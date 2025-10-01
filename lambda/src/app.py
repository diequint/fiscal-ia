import json
import os
import sys
import boto3

# Agregar el directorio actual al path para importar utils
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from utils import validate_fiscal_query, format_fiscal_response, extract_rfc_from_query

# Usa bedrock-agent-runtime para consultar la Knowledge Base con RAG
BEDROCK_REGION = os.environ.get("BEDROCK_REGION", "us-east-1")
KB_ID = os.environ["KNOWLEDGE_BASE_ID"]
MODEL_ID = os.environ["BEDROCK_MODEL_ID"]  # ej: anthropic.claude-3-5-sonnet-20240620-v1:0

bedrock_agent_rt = boto3.client("bedrock-agent-runtime", region_name=BEDROCK_REGION)

def _ok(body: dict, status=200):
    return {
        "statusCode": status,
        "headers": {"content-type": "application/json"},
        "body": json.dumps(body, ensure_ascii=False)
    }

def _error(msg: str, status=500):
    return _ok({"error": msg}, status=status)

def handler(event, context):
    """
    Soporta:
    - API Gateway (HTTP API / REST) con body JSON {"query": "..."}
    - Lambda Function URL (igual)
    """
    try:
        body = {}
        if isinstance(event.get("body"), str):
            try:
                body = json.loads(event["body"])
            except json.JSONDecodeError:
                # permite body plano como querystring
                body = {"query": event["body"]}
        elif isinstance(event.get("body"), dict):
            body = event["body"]

        user_query = (body.get("query") or "").strip()
        if not user_query:
            return _error("Falta 'query' en el body.", 400)

        # Validación y enriquecimiento específico para consultas fiscales
        validation_result = validate_fiscal_query(user_query)
        if not validation_result["valid"]:
            return _error(validation_result["error"], 400)
        
        # Usar la consulta enriquecida si tiene contexto fiscal
        enhanced_query = validation_result["enhanced_query"]
        fiscal_context = {
            "tiene_contexto_fiscal": validation_result["has_fiscal_context"],
            "palabras_clave_fiscales": validation_result["fiscal_keywords"],
            "rfc_detectado": extract_rfc_from_query(user_query)
        }

        # Opcional: parámetros para afinar RAG
        # - generationConfiguration para controlar temperatura, maxTokens, etc.
        # - knowledgeBaseConfiguration para setear número de documentos, filtros por metadatos, etc.
        response = bedrock_agent_rt.retrieve_and_generate(
            input={"text": enhanced_query},
            retrieveAndGenerateConfiguration={
                "type": "KNOWLEDGE_BASE",
                "knowledgeBaseConfiguration": {
                    "knowledgeBaseId": KB_ID,
                    "modelArn": f"arn:aws:bedrock:{BEDROCK_REGION}::foundation-model/{MODEL_ID}",
                    # "retrievalConfiguration": { "vectorSearchConfiguration": { "numberOfResults": 8 } }
                }
            }
        )

        # La forma del payload puede variar; normalizamos una respuesta amigable.
        # Campos típicos: response["output"]["text"], y citas en "citations"
        output_text = response.get("output", {}).get("text", "")
        citations = response.get("citations", [])

        # Formateamos referencias simples (títulos/urls si vienen)
        refs = []
        for c in citations:
            for ref in c.get("retrievedReferences", []):
                title = ref.get("metadata", {}).get("x-amz-bedrock-kb-source-uri") or ref.get("location", {}).get("s3Location", {}).get("uri")
                if title and title not in refs:
                    refs.append(title)

        # Formatear respuesta específica para contexto fiscal mexicano
        formatted_response = format_fiscal_response(output_text, refs)
        
        # Agregar contexto adicional de la consulta
        formatted_response["contexto_consulta"] = fiscal_context
        formatted_response["consulta_original"] = user_query
        
        return _ok(formatted_response)

    except Exception as e:
        # Log detallado en CloudWatch, respuesta simple al cliente
        print(f"[ERROR] {e}")
        return _error(str(e), 500)
