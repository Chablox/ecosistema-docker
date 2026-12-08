# Ecosistema Docker - E-commerce

## Descripción del proyecto

Este proyecto integra una aplicación de comercio electrónico mediante una arquitectura basada en contenedores Docker. Está compuesto por un frontend desarrollado con Next.js, un backend desarrollado con Laravel y una base de datos MySQL.

## Arquitectura

El ecosistema está formado por tres servicios:

| Servicio | Tecnología | Puerto |
|---|---|---|
| Frontend | Next.js 16+ | 3000 |
| Backend | Laravel / PHP 8.3 / Apache | 8000 |
| Base de datos | MySQL 8.0 | 3306 |

## Estructura del proyecto

```text
ecosistema-docker/
├── frontend/
│   ├── Dockerfile
│   └── .dockerignore
├── backend/
│   ├── Dockerfile
│   └── .dockerignore
├── docker-compose.yml
├── .env.example
└── README.md
```

## Tecnologías utilizadas

- Next.js para el frontend.
- Laravel y PHP para el backend.
- MySQL 8.0 para la persistencia de datos.
- Docker para la contenerización.
- Docker Compose para la orquestación de servicios.

## Configuración e instalación

1. Instalar Docker Desktop.
2. Clonar el repositorio.
3. Copiar el archivo `.env.example` y crear un archivo `.env`.
4. Configurar las variables de entorno necesarias.
5. Ejecutar el siguiente comando para construir e iniciar los servicios:

```bash
docker compose up -d --build
```

## Acceso a los servicios

- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- MySQL: localhost:3306

## Comandos principales

Detener los servicios:

```bash
docker compose down
```

Consultar los contenedores:

```bash
docker compose ps
```

Consultar registros:

```bash
docker compose logs
```

## Decisiones técnicas

- Se utilizan Dockerfiles multi-stage para separar las etapas de construcción y ejecución.
- Docker Compose permite administrar los tres servicios desde un solo archivo.
- Las variables de entorno permiten configurar las credenciales de la base de datos.
- Se utilizan volúmenes para conservar los datos de MySQL.
- Los archivos `.dockerignore` excluyen archivos innecesarios y sensibles de las imágenes.

## Estado del proyecto

Se preparó la configuración de contenerización y orquestación. La ejecución y validación de los contenedores queda pendiente.
