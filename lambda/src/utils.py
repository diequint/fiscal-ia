"""
Utilidades para el chatbot fiscal mexicano
"""
import re
from typing import Dict, List, Optional
from datetime import datetime

def validate_fiscal_query(query: str) -> Dict[str, any]:
    """
    Valida y enriquece consultas fiscales mexicanas
    """
    if not query or len(query.strip()) < 3:
        return {"valid": False, "error": "Consulta demasiado corta"}
    
    # Palabras clave fiscales mexicanas comunes
    fiscal_keywords = [
        "sat", "rfc", "factura", "facturación", "iva", "isr", "impuesto", 
        "deducible", "deducciones", "régimen", "actividad empresarial", 
        "persona física", "persona moral", "cfdi", "complemento de pago",
        "retención", "declaración", "mensual", "anual", "provisional",
        "resico", "incorporación fiscal", "pequeño contribuyente"
    ]
    
    query_lower = query.lower()
    found_keywords = [kw for kw in fiscal_keywords if kw in query_lower]
    
    return {
        "valid": True,
        "original_query": query,
        "fiscal_keywords": found_keywords,
        "has_fiscal_context": len(found_keywords) > 0,
        "enhanced_query": enhance_fiscal_query(query, found_keywords)
    }

def enhance_fiscal_query(query: str, keywords: List[str]) -> str:
    """
    Enriquece la consulta con contexto fiscal mexicano
    """
    if not keywords:
        return f"En el contexto fiscal mexicano: {query}"
    
    context_additions = []
    
    # Agregar contexto específico basado en palabras clave
    if any(kw in ["rfc", "sat"] for kw in keywords):
        context_additions.append("considerando las regulaciones del SAT")
    
    if any(kw in ["iva", "isr", "impuesto"] for kw in keywords):
        context_additions.append("según la legislación fiscal mexicana vigente")
    
    if any(kw in ["factura", "cfdi"] for kw in keywords):
        context_additions.append("conforme a las reglas de facturación electrónica")
    
    enhanced = query
    if context_additions:
        enhanced += f" ({', '.join(context_additions)})"
    
    return enhanced

def format_fiscal_response(answer: str, references: List[str]) -> Dict[str, any]:
    """
    Formatea la respuesta para el contexto fiscal mexicano
    """
    # Detectar si la respuesta contiene información fiscal específica
    fiscal_indicators = [
        "artículo", "ley", "código fiscal", "resolución miscelánea",
        "sat", "rfc", "cfdi", "régimen fiscal"
    ]
    
    answer_lower = answer.lower()
    has_legal_content = any(indicator in answer_lower for indicator in fiscal_indicators)
    
    formatted_response = {
        "respuesta": answer,
        "referencias": references,
        "contiene_base_legal": has_legal_content,
        "fecha_consulta": datetime.now().isoformat(),
        "advertencia": "Esta información es de carácter informativo. Para casos específicos, consulte con un contador público autorizado."
    }
    
    # Agregar estructura si detectamos contenido legal
    if has_legal_content:
        formatted_response["tipo_respuesta"] = "Información fiscal con base legal"
    else:
        formatted_response["tipo_respuesta"] = "Información general fiscal"
    
    return formatted_response

def extract_rfc_from_query(query: str) -> Optional[str]:
    """
    Extrae RFC si está presente en la consulta
    """
    # Patrón para RFC mexicano (persona física o moral)
    rfc_pattern = r'\b[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}\b'
    match = re.search(rfc_pattern, query.upper())
    return match.group(0) if match else None