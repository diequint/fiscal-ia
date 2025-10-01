# Asistente Fiscal IA - México

## Descripción del Proyecto

Este es un proyecto **Full Stack** que implementa un **Asistente de Inteligencia Artificial especializado en temas fiscales mexicanos**. La solución nace de la necesidad de brindar apoyo a **profesionistas independientes** y pequeñas empresas que enfrentan desafíos para comprender y cumplir con sus obligaciones fiscales.

### Problema que Resuelve

Muchas personas, especialmente **profesionistas independientes**, tienen conocimientos limitados sobre:

- Cómo funcionan los impuestos en México
- Obligaciones fiscales específicas de su actividad
- Procedimientos para el llenado de facturas
- Declaraciones mensuales y anuales
- Interpretación de normativas fiscales

### Solución Propuesta

Un chatbot inteligente que utiliza **Amazon Bedrock** con **RAG (Retrieval-Augmented Generation)** para proporcionar respuestas precisas y actualizadas sobre temas fiscales mexicanos, basándose en:

1. **Catálogos oficiales del SAT**
2. **Fundamentos legales** (Miscelánea Fiscal, Ley del IVA, Ley del ISR)
3. **Guías de llenado** de facturas y declaraciones

## Arquitectura del Sistema

### Frontend (React + Vite)

- **Framework**: React 19 con Vite
- **Estilos**: Tailwind CSS
- **Routing**: React Router DOM
- **Interfaz**: Chat interactivo para consultas fiscales

### Backend (AWS Lambda)

- **Runtime**: Python 3.12
- **Framework**: AWS SAM
- **IA**: Amazon Bedrock con Claude 3.5 Sonnet
- **Base de Conocimiento**: Vector store con documentos fiscales

## Base de Conocimiento

### Catálogos SAT Incluidos

- `Catalogo_SAT_Clave_Unidad.csv` - Unidades de medida
- `Catalogo_SAT_Forma_de_Pago.csv` - Formas de pago
- `Catalogo_SAT_productos_servicios.csv` - Clasificación de productos y servicios
- `Catalogo_SAT_Regimen_Fiscal.csv` - Régimen fiscal
- `Catalogo_SAT_Uso_CFDI.csv` - Uso de comprobantes fiscales

### Documentos Legales

- **Miscelánea Fiscal** - Normas generales de aplicación fiscal
- **Ley del IVA** - Impuesto al Valor Agregado
- **Ley del ISR** - Impuesto Sobre la Renta
- **Guías de llenado** de facturas y declaraciones

## Tecnologías Utilizadas

### Frontend

- React 19.1.1
- Vite 5.4.19
- Tailwind CSS 3.4.17
- React Router DOM 7.8.2

### Backend

- Python 3.12
- AWS Lambda
- Amazon Bedrock
- AWS SAM
- boto3 1.40.16

### IA y Machine Learning

- Amazon Bedrock Claude 3.5 Sonnet
- RAG (Retrieval-Augmented Generation)
- Vector embeddings para búsqueda semántica

## Estructura del Proyecto

```
desafio-bedrock/
├── front/                    # Aplicación React
│   ├── src/
│   │   ├── components/       # Componentes reutilizables
│   │   ├── pages/           # Páginas de la aplicación
│   │   ├── hooks/           # Custom hooks
│   │   └── router/          # Configuración de rutas
│   └── package.json
├── lambda/                   # Función Lambda
│   ├── src/
│   │   ├── app.py           # Handler principal
│   │   └── utils.py         # Utilidades
│   ├── template.yaml        # Configuración SAM
│   └── requirements.txt
└── catalogos knowledge base/ # Base de conocimiento
    ├── Catalogo_SAT_*.csv   # Catálogos oficiales
    └── documentos_legales/   # Fundamentos legales
```

## Instalación y Configuración

### Prerrequisitos

- Node.js 18+
- Python 3.12
- AWS CLI configurado
- AWS SAM CLI

### Frontend

```bash
cd front
npm install
npm run dev
```

### Backend (Lambda)

```bash
cd lambda
sam build
sam deploy --guided
```

## Funcionalidades

### Para Usuarios

- **Consultas en lenguaje natural** sobre temas fiscales
- **Respuestas contextualizadas** basadas en normativas actuales
- **Interpretación de catálogos SAT** y su aplicación
- **Guías paso a paso** para procedimientos fiscales
- **Clarificación de dudas** sobre regímenes fiscales

### Para Desarrolladores

- **API REST** para integración con otros sistemas
- **Base de conocimiento escalable** con nuevos documentos
- **Logs detallados** para monitoreo y debugging
- **Arquitectura serverless** para escalabilidad automática

## Configuración de AWS

### Variables de Entorno

- `BEDROCK_REGION`: Región de AWS (us-east-1)
- `KNOWLEDGE_BASE_ID`: ID de la base de conocimiento
- `BEDROCK_MODEL_ID`: Modelo de Bedrock a utilizar

### Permisos IAM Requeridos

- `bedrock:InvokeModel`
- `bedrock:Retrieve`
- `bedrock:RetrieveAndGenerate`
- `bedrock:InvokeModelWithResponseStream`

## Casos de Uso

### Profesionistas Independientes

- "¿Qué régimen fiscal me conviene más?"
- "¿Cómo llenar una factura para servicios profesionales?"
- "¿Cuándo debo presentar mi declaración anual?"

### Pequeñas Empresas

- "¿Qué deducciones puedo aplicar?"
- "¿Cómo manejar el IVA en mis ventas?"
- "¿Qué obligaciones tengo como patrón?"
