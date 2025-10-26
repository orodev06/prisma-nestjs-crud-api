# Proyecto NestJS con Prisma ORM

Este es un proyecto sencillo que demuestra la integración de NestJS con Prisma ORM usando Supabase como base de datos.

## Características

- **Framework**: NestJS
- **ORM**: Prisma
- **Base de datos**: PostgreSQL (Supabase)
- **Funcionalidades**: CRUD básico para usuarios y posts

## Estructura del proyecto

```
src/
├── prisma/           # Configuración de Prisma
├── users/            # Módulo de usuarios
├── posts/            # Módulo de posts
├── app.module.ts     # Módulo principal
└── main.ts          # Punto de entrada
```

## Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <tu-repositorio>
   cd prisma-nestjs-project
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   - Copia el archivo `env.example` y renómbralo a `.env`
   - Actualiza la URL de la base de datos con tus credenciales de Supabase:
   ```env
   DATABASE_URL="postgresql://usuario:contraseña@host:puerto/base_de_datos"
   ```

4. **Configurar Supabase**
   - Crea un proyecto en [Supabase](https://supabase.com)
   - Obtén la URL de conexión de tu base de datos
   - Actualiza la variable `DATABASE_URL` en tu archivo `.env`

5. **Generar cliente de Prisma**
   ```bash
   npm run prisma:generate
   ```

6. **Ejecutar migraciones**
   ```bash
   npm run prisma:migrate
   ```

## Ejecutar el proyecto

```bash
# Modo desarrollo
npm run start:dev

# Modo producción
npm run build
npm run start:prod
```

La aplicación estará disponible en `http://localhost:3000`

## API Endpoints

### Usuarios
- `GET /users` - Obtener todos los usuarios
- `GET /users/:id` - Obtener un usuario por ID
- `POST /users` - Crear un nuevo usuario
- `PATCH /users/:id` - Actualizar un usuario
- `DELETE /users/:id` - Eliminar un usuario

### Posts
- `GET /posts` - Obtener todos los posts
- `GET /posts/:id` - Obtener un post por ID
- `POST /posts` - Crear un nuevo post
- `PATCH /posts/:id` - Actualizar un post
- `DELETE /posts/:id` - Eliminar un post

## Ejemplos de uso

### Crear un usuario
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"email": "usuario@ejemplo.com", "name": "Juan Pérez"}'
```

### Crear un post
```bash
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -d '{"title": "Mi primer post", "content": "Contenido del post", "authorId": 1}'
```

## Scripts disponibles

- `npm run start:dev` - Ejecutar en modo desarrollo
- `npm run build` - Compilar el proyecto
- `npm run prisma:generate` - Generar cliente de Prisma
- `npm run prisma:migrate` - Ejecutar migraciones
- `npm run prisma:studio` - Abrir Prisma Studio

## Tecnologías utilizadas

- **NestJS**: Framework de Node.js para aplicaciones escalables
- **Prisma**: ORM moderno para TypeScript y Node.js
- **Supabase**: Plataforma de backend como servicio con PostgreSQL
- **TypeScript**: Lenguaje de programación tipado

## Notas del Desarrollador

Este proyecto fue desarrollado como parte de un taller donde se debía implementar Prisma ORM con NestJS. Durante el desarrollo, surgió un problema de conectividad que es importante documentar:

### Problema de Conectividad Encontrado

Al intentar conectar la aplicación con Supabase, se presentó un error de conexión debido a un problema de compatibilidad IPv4/IPv6. Mi red local no puede resolver correctamente la dirección del servidor de Supabase, lo que resulta en el error:

```
Can't reach database server at db.jvhsqoopozdadnqcbbyn.supabase.co:5432
```

### Intentos de Solución

Probé varias soluciones para resolver este problema:

1. **Configuración de DNS**: Cambié el DNS a Google (8.8.8.8) pero no resolvió el problema
2. **Codificación de caracteres especiales**: Intenté codificar la contraseña en la URL de conexión
3. **Verificación de conectividad**: Confirme que mi conexión a internet funciona correctamente
4. **Uso de Connection Pooling**: Intenté usar el pooler de Supabase pero no tengo acceso a esa configuración en mi plan
5. **Cambio de red**: Intenté usar diferentes conexiones (USB tethering, WiFi) sin éxito

### Estado Actual del Proyecto

Aunque el código está completamente implementado y funcional (como se puede ver en la compilación exitosa), la conexión desde mi red local a Supabase no se puede establecer. Sin embargo:

El código compila correctamente  
Todas las dependencias están instaladas  
El esquema de Prisma está configurado correctamente  
Las tablas ya fueron creadas manualmente en Supabase vía SQL Editor  
Los endpoints están configurados y listos para usarse  



