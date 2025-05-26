# Gestión de Citas

Sistema de gestión para la administración de departamentos, personal, procedimientos y citas. Una aplicación full-stack desarrollada con NestJS en el backend y Next.js en el frontend.

![Logo](./frontend/public/logo.png)

## 📋 Tabla de Contenidos

- [Descripción General](#-descripción-general)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Requisitos Previos](#-requisitos-previos)
- [Configuración del Entorno](#-configuración-del-entorno)
- [Instalación y Ejecución](#-instalación-y-ejecución)
- [Características](#-características)
- [API Documentation](#-api-documentation)
- [Contacto](#-contacto)

## 🌟 Descripción General

Este proyecto es una solución completa para la gestión de departamentos, subdepartamentos, personal, procedimientos y citas. Diseñado con una arquitectura limpia y moderna, separa claramente las responsabilidades entre el frontend y el backend para facilitar el mantenimiento y la escalabilidad.

## 🚀 Tecnologías Utilizadas

### Backend
- **Framework**: NestJS 11
- **Lenguaje**: TypeScript
- **Base de Datos**: MySQL
- **Autenticación**: JWT (JSON Web Token)
- **Documentación API**: Swagger
- **Websockets**: Socket.io para notificaciones en tiempo real

### Frontend
- **Framework**: Next.js 15
- **Lenguaje**: TypeScript
- **UI Components**: PrimeReact
- **Estilos**: TailwindCSS
- **Gestión de Estado**: Zustand
- **Calendario**: FullCalendar
- **Gráficos**: Chart.js

## 📂 Estructura del Proyecto

El proyecto sigue una arquitectura de dominio limpia, separando claramente las capas de aplicación, dominio e infraestructura:

```
gestion-citas-fullstack/
├── backend/                  # Aplicación NestJS
│   ├── src/
│   │   ├── app.module.ts     # Módulo principal
│   │   ├── main.ts           # Punto de entrada
│   │   ├── appointments/     # Gestión de citas
│   │   ├── auth/             # Autenticación
│   │   ├── departament/      # Gestión de departamentos
│   │   ├── notifications/    # Sistema de notificaciones
│   │   ├── offices/          # Gestión de oficinas
│   │   ├── procedures/       # Gestión de procedimientos
│   │   ├── room/             # Gestión de salas
│   │   ├── staff/            # Gestión de personal
│   │   ├── subdepartment/    # Gestión de subdepartamentos
│   │   └── users/            # Gestión de usuarios
│   └── ...
│
└── frontend/                 # Aplicación Next.js
    ├── public/               # Archivos estáticos
    ├── src/
    │   ├── app/              # Páginas de la aplicación
    │   ├── appointments/     # Componentes de citas
    │   ├── auth/             # Componentes de autenticación
    │   ├── context/          # Contextos de React
    │   ├── dashboard/        # Componentes del panel
    │   ├── store/            # Gestión de estado
    │   └── ...
    └── ...
```

## 📋 Requisitos Previos

- Node.js (v18.x o superior)
- npm (v8.x o superior)
- MySQL (v8.x o superior)
- Git

## 🔧 Configuración del Entorno

### Variables de Entorno

1. **Backend (.env)**

Crea un archivo `.env` en la carpeta `backend` con la siguiente configuración:

```
# Server
PORT=3000
NODE_ENV=development
APP_CORS=http://localhost:3001,http://localhost:3000

# Database
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_DATABASE=citas_db

# JWT
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_refresh_secret
JWT_EXPIRATION=1h
JWT_REFRESH_EXPIRATION=7d
```

2. **Frontend (.env.local)**

Crea un archivo `.env.local` en la carpeta `frontend` con la siguiente configuración:

```
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## 💻 Instalación y Ejecución

### Configuración de la Base de Datos

1. Crea una base de datos MySQL:

```bash
mysql -u root -p
CREATE DATABASE citas_db;
exit;
```

### Backend

1. Navega a la carpeta backend:

```bash
cd backend
```

2. Instala las dependencias:

```bash
npm install
```

3. Inicia el servidor en modo desarrollo:

```bash
npm run start:dev
```

El servidor estará disponible en `http://localhost:3000`. La documentación de la API estará disponible en `http://localhost:3000/api`.

### Frontend

1. Navega a la carpeta frontend:

```bash
cd frontend
```

2. Instala las dependencias:

```bash
npm install
```

3. Copia los temas de PrimeReact:

```bash
npm run copy-themes
```

4. Inicia el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3001`.

## 🎯 Características

- **Autenticación y Autorización**: Sistema de inicio de sesión seguro con JWT
- **Gestión de Departamentos**: Creación y administración de departamentos y subdepartamentos
- **Gestión de Personal**: Registro y administración del personal
- **Gestión de Procedimientos**: Configuración de procedimientos disponibles
- **Sistema de Citas**: Programación y gestión de citas
- **Notificaciones en Tiempo Real**: Alertas y notificaciones mediante WebSockets
- **Panel de Control**: Visualización de estadísticas y métricas
- **Calendario Interactivo**: Visualización de citas en un calendario
- **Múltiples Temas**: Personalización de la apariencia de la aplicación

## 📚 API Documentation

La documentación de la API está disponible en `http://localhost:3000/api` una vez que el servidor backend esté en ejecución. Esta documentación está generada con Swagger y proporciona una interfaz interactiva para probar los endpoints.

## 📞 Contacto

Para cualquier consulta o problema, por favor contacte al equipo de desarrollo.

---

Proyecto desarrollado durante mis prácticas de DAW.
