# Chatbot Fiscal Mexicano con AWS Bedrock

Esta Lambda en Python expone un endpoint HTTP que conecta con Amazon Bedrock para consultar una Knowledge Base.
Recibe una pregunta en JSON, la envía al agente de Bedrock y devuelve una respuesta con texto y referencias.
Está pensada para profesionistas independientes en temas fiscales, usando normativa y catálogos del SAT como fuente.
Incluye ejemplo de despliegue con AWS SAM y pruebas vía curl o sam local

## Estructura del Proyecto

```
lambda-bedrock/
├── src/
│   ├── app.py           # 🚀 Handler principal de Lambda
│   └── utils.py         # 🔧 Utilidades fiscales mexicanas
├── template.yaml        # 📋 Infraestructura SAM
├── requirements.txt     # 📦 Dependencias Python
├── event.json          # 🧪 Evento de prueba principal
├── event-samples.json  # 📚 Múltiples ejemplos de consultas
└── README.md           # 📖 Esta documentación
```

## 🚀 Instalación y Despliegue

### 1. Clona y prepara el proyecto
```bash
git clone <tu-repositorio>
cd lambda-bedrock
```

### 2. Configura las variables de entorno
```bash
# Obtén el ID de tu Knowledge Base desde la consola de AWS Bedrock
export KNOWLEDGE_BASE_ID="PB7Y1GFPEC"
export BEDROCK_MODEL_ID="anthropic.claude-3-5-sonnet-20240620-v1:0"
export AWS_REGION="us-east-1"
```

### 3. Despliega con SAM
```bash
# Build del proyecto
sam build

# Deploy interactivo (primera vez)
sam deploy --guided

# Deploy rápido (deploys posteriores)
sam deploy
```

### 4. Parámetros de despliegue
Durante `sam deploy --guided` te pedirá:
- **KnowledgeBaseIdParam**: ID de tu Knowledge Base
- **BedrockModelIdParam**: Modelo a usar (default: claude-3-5-sonnet)
- **AwsRegionParam**: Región AWS (default: us-east-1)

## 🧪 Pruebas

### Prueba local
```bash
# Prueba con evento de ejemplo
sam local invoke ChatbotFiscalFunction -e event.json

# Servidor local para API
sam local start-api
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"query": "¿Qué es el régimen RESICO?"}'
```

### Prueba en AWS
```bash
# Usando el endpoint desplegado
curl -X POST https://tu-api-id.execute-api.us-east-1.amazonaws.com/chat \
  -H "Content-Type: application/json" \
  -d '{"query": "¿Cuáles son las obligaciones del CFDI?"}'
```

## Ejemplos de Consultas

El chatbot está optimizado para consultas fiscales mexicanas:

```json
{
  "query": "¿Qué requisitos debe cumplir un CFDI para ser válido?"
}
```

```json
{
  "query": "¿Qué gastos son deducibles para persona física con actividad empresarial?"
}
```

## Formato de Respuesta

```json
{
  "respuesta": "El régimen RESICO (Régimen Simplificado de Confianza)...",
  "referencias": [
    "https://sat.gob.mx/...",
    "Código Fiscal Art. 111..."
  ],
  "contiene_base_legal": true,
  "fecha_consulta": "2024-01-15T10:30:00.000Z",
  "tipo_respuesta": "Información fiscal con base legal",
  "advertencia": "Esta información es de carácter informativo. Para casos específicos, consulte con un contador público autorizado.",
  "contexto_consulta": {
    "tiene_contexto_fiscal": true,
    "palabras_clave_fiscales": ["resico", "régimen", "obligaciones"],
    "rfc_detectado": null
  },
  "consulta_original": "¿Cuáles son las obligaciones fiscales en el régimen RESICO?"
}
```

### CloudWatch Logs
Los logs se almacenan en formato JSON en CloudWatch:
```bash
# Ver logs en tiempo real
sam logs -n ChatbotFiscalFunction --tail
```

### Métricas importantes
- **Invocaciones**: Número de consultas procesadas
- **Duración**: Tiempo de respuesta promedio
- **Errores**: Fallos en consultas o conexiones a Bedrock


### Permisos IAM
El template incluye permisos mínimos necesarios:
- `bedrock:InvokeModel`
- `bedrock:RetrieveAndGenerate`
- `logs:CreateLogGroup` / `logs:CreateLogStream` / `logs:PutLogEvents`