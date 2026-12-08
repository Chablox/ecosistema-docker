# TechStore - Tienda de tecnología

Frontend de comercio electrónico desarrollado con **Next.js 16**, TypeScript y Tailwind CSS, conectado a una API REST desarrollada en Laravel.

## Funcionalidades implementadas

- Catálogo de productos.
- Consulta de productos desde la API de Laravel.
- Detalle dinámico de cada producto.
- Agregar productos al carrito.
- Modificar cantidades.
- Eliminar productos del carrito.
- Cálculo automático del total de compra.
- Almacenamiento local del carrito mediante localStorage.

## Tecnologías utilizadas

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- Axios
- Laravel REST API

## Requisitos

- Node.js
- npm
- API Laravel funcionando.

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/Chablox/ecommerce-frontend.git
```

Entrar a la carpeta:

```bash
cd ecommerce-frontend
```

Instalar dependencias:

```bash
npm install
```

Crear un archivo `.env.local` en la raíz del proyecto con:

```env
API_BASE_URL=http://127.0.0.1:8000/api
```

Iniciar el servidor:

```bash
npm run dev
```

Abrir en el navegador:

http://localhost:3000

## Rutas principales

- `/` - Catálogo de productos.
- `/products/[id]` - Detalle dinámico del producto.
- `/cart` - Carrito de compras.

## Repositorio

https://github.com/Chablox/ecommerce-frontend