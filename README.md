# prueba-tecnica

Prueba técnica para la vacante de Trainee Frontend Developer. Aplicación web construida con Next.js 16 que implementa autenticación, gestión de usuarios, posts y un buscador de libros.

---

## Requisitos

- Node.js v18 o superior (desarrollado con v24.14.0)
- npm o yarn
- Cuenta en [app.reqres.in](https://app.reqres.in) para obtener una API key

---

## Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/JafetCid/prueba-frontend.git
cd prueba-tecnica

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env.local
# Edita .env.local y agrega tu API key de ReqRes

# 4. Iniciar el servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## Variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto con las siguientes variables:

```env
REQRES_API_KEY=tu_api_key_aqui
```

Puedes obtener tu API key en [app.reqres.in/api-keys](https://app.reqres.in/api-keys).

---

## Credenciales de prueba

La aplicación usa la API de ReqRes para autenticación. Puedes usar las siguientes credenciales:

| Email | Password | Rol |
|-------|----------|-----|
| eve.holt@reqres.in | cualquier password | admin |
| charles.morris@reqres.in | cualquier password | user |

> El rol `admin` puede crear y editar posts. El rol `user` solo tiene acceso de lectura.

---

## Funcionalidades

### Autenticación
- Login con validación de formulario usando Zod y React Hook Form
- `accessToken` guardado en cookie accesible por JS (duración: 1 día)
- `refreshToken` simulado guardado en cookie `HttpOnly, Secure, SameSite=Lax` desde un Route Handler del servidor
- Logout limpia cookies y estado global
- Protección de rutas con middleware de Next.js

### Gestión de Usuarios `/users`
- Tabla con TanStack Table y paginación real usando ReqRes
- Búsqueda global por nombre, apellido y correo
- Filtro por rol simulado (admin/user)
- Selección múltiple con bulk actions (borrado masivo con modal de confirmación)
- Exportar usuarios a CSV

### Posts `/posts`
- Listado de posts obtenidos de JSONPlaceholder
- Crear y editar posts con actualizaciones optimistas (TanStack Query)
- Posts favoritos guardados en Zustand con persistencia en localStorage
- Permisos por rol: solo admin puede crear/editar posts
- Página de detalle con comentarios del post

### Buscador de Libros `/books`
- Búsqueda de libros usando Open Library API
- Filtros por autor y año de publicación
- Paginación de resultados
- Modal de detalle del libro seleccionado

---

## Stack tecnológico

| Tecnología | Uso |
|------------|-----|
| Next.js 16 (App Router) | Framework principal |
| TypeScript | Tipado estático |
| Zustand + persist | Estado global y persistencia |
| TanStack Query | Data fetching y caché |
| TanStack Table | Tablas con filtros y paginación |
| Tailwind CSS | Estilos |
| Shadcn UI | Componentes de UI |
| React Hook Form + Zod | Formularios y validación |
| Sonner | Notificaciones toast |
| js-cookie | Manejo de cookies en el cliente |

---

## Arquitectura

El proyecto sigue una arquitectura limpia con separación clara de responsabilidades:

```
src/
├── app/
│   ├── (auth)/login          # Rutas públicas
│   ├── (protected)/          # Rutas protegidas con layout propio
│   │   ├── users/
│   │   ├── posts/[id]/
│   │   └── books/
│   └── api/                  # Route Handlers del servidor
│       └── auth/login        # Manejo seguro de cookies HttpOnly
├── components/               # Componentes organizados por dominio
├── hooks/                    # Custom hooks con TanStack Query
├── services/                 # Capa de acceso a APIs externas
├── store/                    # Estado global con Zustand
├── types/                    # Tipos e interfaces de TypeScript
├── lib                       # Schemas de validación con Zod y utils
│   ├── schemas
│   └── utils
│
└── styles                    # Estilos globales 
```

---

## Decisiones técnicas

### Manejo de tokens
El `accessToken` se guarda en una cookie accesible por JS para que el middleware de Next.js pueda leerlo y proteger las rutas. El `refreshToken` se simula como una cookie `HttpOnly` creada desde un Route Handler del servidor (`/api/auth/login`), ya que las cookies `HttpOnly` no pueden ser escritas desde el cliente, cumpliendo así con las buenas prácticas de seguridad.

### Actualizaciones optimistas
Se implementaron actualizaciones optimistas en la creación y edición de posts con TanStack Query. Esto significa que la UI se actualiza inmediatamente sin esperar la respuesta del servidor, mejorando la experiencia de usuario. Si la petición falla, se revierte al estado anterior automáticamente.

### Roles simulados
Los roles se simulan basándose en el email del usuario al iniciar sesión. El email `eve.holt@reqres.in` recibe el rol `admin` y cualquier otro email recibe el rol `user`. El rol se persiste en `localStorage` mediante el middleware `persist` de Zustand para que no se pierda al recargar la página.

### Protección de rutas
Se usa una combinación de middleware de Next.js (verifica la cookie en el servidor antes de renderizar) y un layout Server Component para las rutas protegidas. Esto elimina cualquier flash de contenido no autorizado y maneja correctamente el caché del navegador (bfcache).

### API key de ReqRes
La API key de ReqRes se guarda en una variable de entorno del servidor y se consume únicamente desde Route Handlers, nunca desde el cliente. Esto evita exponer la key en el bundle de JavaScript del navegador.

---

## Scripts disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run start    # Servidor de producción
npm run lint     # Linter
```

---

## APIs utilizadas

- [ReqRes](https://reqres.in) — Autenticación y listado de usuarios
- [JSONPlaceholder](https://jsonplaceholder.typicode.com) — Posts y comentarios
- [Open Library](https://openlibrary.org/developers/api) — Búsqueda de libros