# 🏢 Gestión de Citas

<div align="center">
  <img src="./frontend/public/logo.png" alt="Logo" width="200px"/>
  <br/>
  <br/>
  <p><strong>Sistema integral de gestión para la administración de departamentos, personal, procedimientos y citas</strong></p>
  <p>Una aplicación full-stack desarrollada con NestJS en el backend y Next.js en el frontend</p>
  
  <div>
    <img src="https://img.shields.io/badge/NestJS-11-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS 11"/>
    <img src="https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 15"/>
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
    <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL"/>
  </div>
</div>

## 📋 Tabla de Contenidos

- [🌟 Descripción General](#-descripción-general)
- [🚀 Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [📂 Estructura del Proyecto](#-estructura-del-proyecto)
- [📋 Requisitos Previos](#-requisitos-previos)
- [🔧 Configuración del Entorno](#-configuración-del-entorno)
- [💻 Instalación y Ejecución](#-instalación-y-ejecución)
- [🎯 Características](#-características)
- [📚 API Documentation](#-api-documentation)
- [📞 Contacto](#-contacto)

## 🌟 Descripción General

Este proyecto es una solución completa para la gestión de departamentos, subdepartamentos, personal, procedimientos y citas. Diseñado con una arquitectura limpia y moderna, separa claramente las responsabilidades entre el frontend y el backend para facilitar el mantenimiento y la escalabilidad.

<div align="center">
  <img src="https://github.com/devicons/devicon/raw/master/icons/nestjs/nestjs-original.svg" width="60" alt="NestJS">
  <img src="https://github.com/devicons/devicon/raw/master/icons/nextjs/nextjs-original.svg" width="60" alt="Next.js">
  <img src="https://github.com/devicons/devicon/raw/master/icons/typescript/typescript-original.svg" width="60" alt="TypeScript">
  <img src="https://github.com/devicons/devicon/raw/master/icons/mysql/mysql-original.svg" width="60" alt="MySQL">
</div>

### Propósito Principal

El sistema busca optimizar los procesos administrativos mediante:

- **Centralización de la información**: Todos los datos relevantes en un solo lugar
- **Automatización de procesos**: Reducción de tareas manuales
- **Mejora de la comunicación**: Notificaciones en tiempo real
- **Seguimiento efectivo**: Control y monitoreo de actividades

## 🚀 Tecnologías Utilizadas

<table>
  <tr>
    <th>Backend</th>
    <th>Frontend</th>
  </tr>
  <tr>
    <td>
      <ul>
        <li><strong>Framework</strong>: NestJS 11</li>
        <li><strong>Lenguaje</strong>: TypeScript</li>
        <li><strong>Base de Datos</strong>: MySQL</li>
        <li><strong>Autenticación</strong>: JWT (JSON Web Token)</li>
        <li><strong>Documentación API</strong>: Swagger</li>
        <li><strong>Websockets</strong>: Socket.io para notificaciones en tiempo real</li>
        <li><strong>ORM</strong>: TypeORM para manejo de datos</li>
        <li><strong>Validación</strong>: Class-validator y class-transformer</li>
      </ul>
    </td>
    <td>
      <ul>
        <li><strong>Framework</strong>: Next.js 15</li>
        <li><strong>Lenguaje</strong>: TypeScript</li>
        <li><strong>UI Components</strong>: PrimeReact</li>
        <li><strong>Estilos</strong>: TailwindCSS</li>
        <li><strong>Gestión de Estado</strong>: Zustand</li>
        <li><strong>Calendario</strong>: FullCalendar</li>
        <li><strong>Gráficos</strong>: Chart.js</li>
        <li><strong>HTTP Client</strong>: Axios</li>
        <li><strong>Notificaciones</strong>: React-Toastify y SweetAlert2</li>
      </ul>
    </td>
  </tr>
</table>

## 📂 Estructura del Proyecto

El proyecto sigue una arquitectura de dominio limpia (Clean Architecture), separando claramente las capas de aplicación, dominio e infraestructura:

<div align="center">
  <img src="https://miro.medium.com/v2/resize:fit:1400/format:webp/1*yR4C1B-YfMh5zqpbHzTyag.png" alt="Clean Architecture" width="500px"/>
  <p><i>Diagrama de Clean Architecture aplicado al proyecto</i></p>
</div>

```
gestion-citas-fullstack/
├── backend/                  # Aplicación NestJS
│   ├── src/
│   │   ├── app.module.ts     # Módulo principal
│   │   ├── main.ts           # Punto de entrada
│   │   ├── appointments/     # Gestión de citas
│   │   │   ├── application/  # Casos de uso
│   │   │   ├── domain/       # Entidades y reglas de negocio
│   │   │   └── infrastructure/ # Controladores, repositorios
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
    │   ├── logo.png          # Logo de la aplicación
    │   └── themes/           # Temas de PrimeReact
    ├── src/
    │   ├── app/              # Páginas de la aplicación
    │   ├── appointments/     # Componentes de citas
    │   ├── auth/             # Componentes de autenticación
    │   ├── context/          # Contextos de React
    │   ├── dashboard/        # Componentes del panel
    │   ├── store/            # Gestión de estado (Zustand)
    │   └── ...
    └── ...
```

### Beneficios de esta estructura:

- **Independencia de frameworks**: El código central no depende de librerías o frameworks específicos
- **Testabilidad**: Facilita la creación de pruebas unitarias e integración
- **Mantenibilidad**: Cada componente tiene una responsabilidad única y clara
- **Escalabilidad**: Permite añadir nuevas funcionalidades sin afectar las existentes

## 📋 Requisitos Previos

<table>
  <tr>
    <th>Requisito</th>
    <th>Versión</th>
    <th>Enlace de Descarga</th>
  </tr>
  <tr>
    <td>Node.js</td>
    <td>v18.x o superior</td>
    <td><a href="https://nodejs.org/es/download/">Descargar Node.js</a></td>
  </tr>
  <tr>
    <td>npm</td>
    <td>v8.x o superior</td>
    <td>Incluido con Node.js</td>
  </tr>
  <tr>
    <td>MySQL</td>
    <td>v8.x o superior</td>
    <td><a href="https://dev.mysql.com/downloads/installer/">Descargar MySQL</a></td>
  </tr>
  <tr>
    <td>Git</td>
    <td>Cualquier versión reciente</td>
    <td><a href="https://git-scm.com/downloads">Descargar Git</a></td>
  </tr>
</table>

## 🔧 Configuración del Entorno

### Variables de Entorno

<details>
<summary><strong>Backend (.env)</strong> - Click para expandir</summary>

Crea un archivo `.env` en la carpeta `backend` con la siguiente configuración:

```ini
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

> **Nota**: Reemplaza `your_password`, `your_jwt_secret` y `your_refresh_secret` con valores seguros y únicos.
</details>

<details>
<summary><strong>Frontend (.env.local)</strong> - Click para expandir</summary>

Crea un archivo `.env.local` en la carpeta `frontend` con la siguiente configuración:

```ini
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
NEXT_PUBLIC_API_URL=http://localhost:3000
```

> **Nota**: Estos valores deben coincidir con la configuración del servidor backend.
</details>

## 💻 Instalación y Ejecución

### Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/gestion-citas-fullstack.git
cd gestion-citas-fullstack
```

### Configuración de la Base de Datos

<details>
<summary>Instrucciones para MySQL - Click para expandir</summary>

1. Accede a MySQL desde la terminal:

```bash
mysql -u root -p
```

2. Crea una nueva base de datos:

```sql
CREATE DATABASE citas_db;
```

3. Verifica que la base de datos se ha creado correctamente:

```sql
SHOW DATABASES;
```

4. Sal de MySQL:

```sql
EXIT;
```

</details>

### Backend

<div align="center">
  <img src="https://nestjs.com/img/logo-small.svg" alt="NestJS" width="120px"/>
</div>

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

El servidor estará disponible en `http://localhost:3000`.
La documentación de la API estará disponible en `http://localhost:3000/api`.

### Frontend

<div align="center">
  <img src="https://raw.githubusercontent.com/vercel/next.js/canary/docs/public/images/nextjs-logo-light.svg" alt="Next.js" width="200px" style="background-color: white; padding: 10px; border-radius: 10px;"/>
</div>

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

<details>
<summary>Otros comandos útiles - Click para expandir</summary>

```bash
# Compilar la aplicación
npm run build

# Iniciar en modo producción
npm run start

# Ejecutar linter
npm run lint
```
</details>

La aplicación estará disponible en `http://localhost:3001`.

### Verificación de Funcionamiento

Para comprobar que todo está funcionando correctamente:

1. Abre tu navegador y accede a `http://localhost:3001`
2. Deberías ver la página de inicio de la aplicación
3. La documentación de la API estará en `http://localhost:3000/api`

## 🎯 Características

<div align="center">
  <table>
    <tr>
      <td align="center">
        <img src="https://cdn-icons-png.flaticon.com/512/1791/1791961.png" width="60" alt="Auth"/>
        <br/>
        <strong>Autenticación</strong>
        <br/>
        Sistema de inicio de sesión seguro con JWT
      </td>
      <td align="center">
        <img src="https://cdn-icons-png.flaticon.com/512/1570/1570887.png" width="60" alt="Departments"/>
        <br/>
        <strong>Departamentos</strong>
        <br/>
        Gestión de departamentos y subdepartamentos
      </td>
      <td align="center">
        <img src="https://cdn-icons-png.flaticon.com/512/681/681494.png" width="60" alt="Staff"/>
        <br/>
        <strong>Personal</strong>
        <br/>
        Registro y administración del personal
      </td>
    </tr>
    <tr>
      <td align="center">
        <img src="https://cdn-icons-png.flaticon.com/512/5726/5726732.png" width="60" alt="Procedures"/>
        <br/>
        <strong>Procedimientos</strong>
        <br/>
        Configuración de procedimientos disponibles
      </td>
      <td align="center">
        <img src="https://cdn-icons-png.flaticon.com/512/2693/2693507.png" width="60" alt="Appointments"/>
        <br/>
        <strong>Citas</strong>
        <br/>
        Programación y gestión de citas
      </td>
      <td align="center">
        <img src="https://cdn-icons-png.flaticon.com/512/3503/3503822.png" width="60" alt="Notifications"/>
        <br/>
        <strong>Notificaciones</strong>
        <br/>
        Alertas en tiempo real mediante WebSockets
      </td>
    </tr>
    <tr>
      <td align="center">
        <img src="https://cdn-icons-png.flaticon.com/512/3652/3652191.png" width="60" alt="Dashboard"/>
        <br/>
        <strong>Panel de Control</strong>
        <br/>
        Visualización de estadísticas y métricas
      </td>
      <td align="center">
        <img src="https://cdn-icons-png.flaticon.com/512/4302/4302126.png" width="60" alt="Calendar"/>
        <br/>
        <strong>Calendario</strong>
        <br/>
        Visualización interactiva de citas
      </td>
      <td align="center">
        <img src="https://cdn-icons-png.flaticon.com/512/1055/1055183.png" width="60" alt="Themes"/>
        <br/>
        <strong>Temas</strong>
        <br/>
        Personalización de la apariencia
      </td>
    </tr>
  </table>
</div>

### Funcionalidades Detalladas

- **Sistema de Usuarios y Roles**: Diferentes niveles de acceso según el tipo de usuario
- **Gestión de Oficinas y Salas**: Administración de espacios físicos para las citas
- **Sistema de Localización**: Gestión de ubicaciones para departamentos y oficinas
- **Notificaciones Push**: Alertas automáticas para cambios en citas y procedimientos
- **Reportes y Estadísticas**: Generación de informes sobre la actividad del sistema

## 📚 API Documentation

<div align="center">
  <img src="https://static1.smartbear.co/swagger/media/assets/images/swagger_logo.svg" alt="Swagger" width="250px"/>
</div>

La documentación de la API está disponible en `http://localhost:3000/api` una vez que el servidor backend esté en ejecución. Esta documentación está generada con Swagger y proporciona una interfaz interactiva para probar los endpoints.

<div align="center">
  <img src="https://miro.medium.com/v2/resize:fit:1400/1*8rjRODpB7wkJ_YqIWL8XYA.png" alt="Swagger UI Example" width="600px"/>
  <p><i>Ejemplo de la interfaz de Swagger para probar los endpoints</i></p>
</div>

### Principales Endpoints

<details>
<summary><strong>Autenticación</strong> - Click para expandir</summary>

- `POST /api/v1/auth/login` - Iniciar sesión para personal
- `POST /api/v1/user-auth/login` - Iniciar sesión para usuarios
- `POST /api/v1/auth/refresh` - Refrescar token
- `POST /api/v1/auth/logout` - Cerrar sesión

</details>

<details>
<summary><strong>Usuarios y Personal</strong> - Click para expandir</summary>

- `GET /api/v1/users` - Obtener todos los usuarios
- `POST /api/v1/users` - Crear un nuevo usuario
- `GET /api/v1/staff` - Obtener todo el personal
- `POST /api/v1/staff` - Registrar nuevo personal

</details>

<details>
<summary><strong>Departamentos</strong> - Click para expandir</summary>

- `GET /api/v1/departments` - Obtener todos los departamentos
- `POST /api/v1/departments` - Crear un nuevo departamento
- `GET /api/v1/subdepartments` - Obtener todos los subdepartamentos
- `POST /api/v1/subdepartments` - Crear un nuevo subdepartamento

</details>

<details>
<summary><strong>Citas</strong> - Click para expandir</summary>

- `GET /api/v1/appointments` - Obtener todas las citas
- `POST /api/v1/appointments` - Crear una nueva cita
- `PUT /api/v1/appointments/:id` - Actualizar una cita existente
- `DELETE /api/v1/appointments/:id` - Cancelar una cita

</details>

### Seguridad

Todos los endpoints protegidos requieren un token JWT válido en el encabezado de autorización:

```
Authorization: Bearer <your_jwt_token>
```

## 📞 Contacto

<div align="center">
  <table>
    <tr>
      <td align="center">
        <img src="https://github.com/github.png" width="100" alt="GitHub"/>
        <br/>
        <a href="https://github.com/tu-usuario/gestion-citas-fullstack">
          <strong>GitHub</strong>
        </a>
        <br/>
        Repositorio del proyecto
      </td>
      <td align="center">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Gmail_icon_%282020%29.svg/2560px-Gmail_icon_%282020%29.svg.png" width="100" alt="Email"/>
        <br/>
        <a href="mailto:tu-email@example.com">
          <strong>Email</strong>
        </a>
        <br/>
        Consultas y soporte
      </td>
      <td align="center">
        <img src="https://citas.com/wp-content/uploads/2018/11/logo-citas-200x.png" width="100" alt="Gestión de Citas"/>
        <br/>
        <a href="https://citas.com">
          <strong>Gestión de Citas</strong>
        </a>
        <br/>
        Página oficial
      </td>
    </tr>
  </table>
</div>

Para cualquier consulta o problema relacionado con este proyecto, por favor contacte al equipo de desarrollo.

---

<div align="center">
  <p>
    <strong>Proyecto desarrollado durante mis prácticas de DAW</strong>
  </p>
  <p>© 2025 Javier Ferrer Díaz</p>
  
  <p>
    <a href="https://nestjs.com/" target="_blank">
      <img src="https://img.shields.io/badge/Powered%20by-NestJS-ea2845.svg?style=flat-square" alt="Powered by NestJS" />
    </a>
    <a href="https://nextjs.org/" target="_blank">
      <img src="https://img.shields.io/badge/Made%20with-Next.js-000000.svg?style=flat-square" alt="Made with Next.js" />
    </a>
    <a href="https://www.typescriptlang.org/" target="_blank">
      <img src="https://img.shields.io/badge/Built%20with-TypeScript-3178c6.svg?style=flat-square" alt="Built with TypeScript" />
    </a>
  </p>
</div>
