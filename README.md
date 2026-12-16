# PixelCodePro — API

API REST de la plataforma PixelCodePro, construida con Bun y Elysia en TypeScript.

## Funcionalidades
- Autenticación y gestión de usuarios y clientes
- Gestión de servicios, planes de precios y solicitudes de contacto
- Generación de documentos PDF con Puppeteer y folios correlativos
- Exportación de datos a Excel
- Validación con Google reCAPTCHA

## Tecnologías
Bun · Elysia · TypeScript · Firebase (Auth, Firestore, Storage) · Puppeteer · ExcelJS · Docker

## Estructura
`routes/` → `controllers/` → `services/`, con configuración en `config/` y tipos en `types/`.

## Ejecutar en local
```bash
bun install
bun run dev
```
Las credenciales de Firebase se leen desde variables de entorno (archivo `.env`, no incluido en el repositorio).

## Docker
```bash
docker build -t pixelcode-api .
docker run -p 3000:3000 --env-file .env pixelcode-api
```
