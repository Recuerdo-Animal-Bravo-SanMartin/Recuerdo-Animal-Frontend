# Recuerdo Animal — Frontend V13

## Descripción del proyecto

Recuerdo Animal es una aplicación web orientada a la
comercialización de productos y servicios conmemorativos
para mascotas.

El frontend permite consultar el catálogo, explorar
categorías, configurar productos, gestionar el carrito,
realizar pedidos y acceder a funcionalidades administrativas.

Esta versión se encuentra integrada con el Backend V2,
desarrollado con Spring Boot y MySQL.

## Tecnologías utilizadas

- React
- TypeScript
- Bootstrap
- Vite
- React Router
- Jasmine
- Karma
- ESLint
- Git y GitHub

## Arquitectura del proyecto

La aplicación se encuentra dividida en dos repositorios:

- Frontend: React y TypeScript.
- Backend: Java, Spring Boot y MySQL.

### Repositorio del backend

https://github.com/Recuerdo-Animal-Bravo-SanMartin/Recuerdo-Animal-Backend

El frontend consume los servicios REST proporcionados
por el backend mediante peticiones HTTP.

## Requisitos previos

- Node.js 22.12 o superior dentro de la rama 22,
  o una versión posterior compatible con Vite 8.
- npm.
- Git.
- Visual Studio Code (recomendado).
- Backend V2 configurado y en ejecución.
- MySQL configurado según el README del backend.

## Instalación

Clonar el repositorio:

```powershell
git clone https://github.com/Recuerdo-Animal-Bravo-SanMartin/Recuerdo-Animal-Frontend.git
```

Ingresar a la carpeta del proyecto:

```powershell
cd Recuerdo-Animal-Frontend
```

Instalar las dependencias:

```powershell
npm ci
```

## Ejecución del proyecto

Primero, iniciar el Backend V2 siguiendo las instrucciones
de su repositorio.

El backend debe estar disponible en:

http://localhost:8080

Posteriormente, desde la carpeta del frontend, ejecutar:

```powershell
npm run dev
```

Abrir la aplicación en:

http://localhost:5173

Vite redirige las peticiones /api hacia el backend
mediante un proxy de desarrollo.

## Cuentas

Los clientes crean su cuenta en `/registro`. El administrador utiliza la contraseña privada configurada en el backend.

## Funcionalidades principales

- Registro de clientes e inicio de sesión.
- Autenticación mediante JWT.
- Renovación de tokens de acceso.
- Protección de rutas según el rol del usuario.
- Visualización del catálogo de productos.
- Navegación por categorías.
- Configuración de productos.
- Gestión del carrito de compras.
- Registro de pedidos.
- Simulación de pago.
- Administración de productos y categorías.

## Compilación

Para comprobar TypeScript y generar la compilación:

```powershell
npm run build
```

Los archivos compilados se generan en la carpeta dist.

## Pruebas unitarias

El proyecto utiliza Jasmine y Karma.

Para ejecutar las pruebas:

```powershell
npm test
```

Se requiere un navegador compatible con la configuración
establecida en karma.conf.cjs.

## Análisis de código

```powershell
npm run lint
```

## Seguridad y autenticación

El frontend utiliza el contrato de autenticación
proporcionado por el backend:

- accessToken
- refreshToken
- sesion

Los tokens se almacenan en sessionStorage y se conservan
al recargar la pestaña.

La autorización de las operaciones protegidas debe ser
validada por el backend.

El carrito se mantiene localmente. Durante el checkout,
el backend calcula el total del pedido, evitando depender
del precio calculado por el cliente.

## Auditoría de dependencias

Se ejecutaron los siguientes comandos:

```powershell
npm audit
npm audit fix
npm audit --omit=dev
```

Resultados de la última revisión:

- 0 vulnerabilidades críticas.
- 0 vulnerabilidades altas.
- 5 vulnerabilidades moderadas en dependencias de desarrollo.
- 0 vulnerabilidades reportadas en dependencias de producción.

Las vulnerabilidades restantes están asociadas al entorno
de pruebas Karma.

No se aplicaron actualizaciones forzadas para evitar
introducir incompatibilidades en las pruebas unitarias.

## Limitaciones actuales

- El pago es simulado.
- El carrito se almacena localmente.
- El historial de pedidos dispone de endpoints en el backend,
  pero no cuenta con una pantalla propia en el frontend.
- El almacenamiento de tokens en sessionStorage presenta
  riesgos frente a ataques XSS.
- El proxy de Vite está destinado al desarrollo local.
- Un despliegue en producción requiere configuración
  adicional de HTTPS y comunicación con el backend.

## Estado del proyecto

El proyecto se encuentra en etapa de integración y
verificación.

Tareas pendientes:

- [ ] Revisar advertencia de instalación de esbuild.
- [ ] Verificar compilación del frontend.
- [ ] Ejecutar pruebas unitarias.
- [ ] Verificar inicio de sesión y renovación de tokens.
- [ ] Verificar catálogo y categorías.
- [ ] Verificar operaciones administrativas.
- [ ] Verificar carrito y checkout.
- [ ] Verificar integración completa con MySQL.

## Contexto académico

Proyecto Recuerdo Animal.

Asignatura: Desarrollo Fullstack — DSY1104.

Institución: Duoc UC.

Equipo de desarrollo: Bravo y San Martín.

## Docker

Ejecutar Compose desde el backend; configurar FRONTEND_CONTEXT según la ubicación de este proyecto. El registro está en /registro. Nginx limita solicitudes de registro por IP; HTTPS debe configurarse antes de publicar.
