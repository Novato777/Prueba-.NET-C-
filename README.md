# Prueba Técnica - Desarrollo Fullstack

Este proyecto representa la solución desarrollada para la prueba técnica, enfocada en un sistema de gestión de productos con soporte para múltiples imágenes. El objetivo fue crear una herramienta funcional, fácil de usar y con una estructura organizada.

## Sobre el proyecto

La aplicación está dividida en dos partes:

1. **El Servidor (Backend):** Construido con .NET. Es el encargado de procesar toda la información, conectarse con la base de datos y asegurar que las imágenes se guarden correctamente.
2. **La Interfaz (Frontend):** Construida con React. Es la parte visual donde el usuario interactúa, agrega productos y visualiza las fotos de forma sencilla y rápida.

---

## Cómo ponerlo a funcionar

Sigue estos pasos para instalar y ejecutar el proyecto en tu computadora.

### 1. Preparación del Backend
Entra a la carpeta del servidor y prepara la base de datos:

```bash
cd backend/PruebaTecnica.API
dotnet restore
dotnet ef database update
dotnet run
```
*Una vez que veas que está corriendo, ya puedes usar la API.*

### 2. Preparación del Frontend
En una nueva terminal, instala las librerías necesarias y arranca la interfaz:

```bash
cd frontend/fronted
npm install
npm run dev
```
*Esto te dará un enlace (normalmente http://localhost:5173) para abrir la aplicación en tu navegador.*

---

## Pruebas
Si quieres verificar que la lógica del servidor funciona bien, corre este comando:

```bash
cd backend/PruebaTecnica.Tests
dotnet test
```
