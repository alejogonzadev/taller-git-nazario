# Nazario – Concesionario de vehículos

Aplicación web para un concesionario de vehículos de gama alta: catálogo con vista de detalle, ubicación, equipo de asesores, registro e inicio de sesión con activación por correo, recuperación de contraseña y panel administrativo de usuarios, productos y servicios.

## Estructura

| Carpeta | Contenido |
| --- | --- |
| `BackendIbero06/` | API en Node.js + Express, con MongoDB (Mongoose), sesiones y envío de correos (Nodemailer) |
| `FrontEndNazarioFull/` | Aplicación en Angular 17 con Bootstrap 4 y SweetAlert2 |

## Requisitos

- Node.js 18 o superior
- MongoDB Community en `127.0.0.1:27017`
- Angular CLI 17: `npm install -g @angular/cli@17`

## Puesta en marcha

### 1. Backend (puerto 3000)

```bash
cd BackendIbero06
npm install
copy .env.example .env
npm start
```

Después de copiar el archivo, abre `.env` y completa los valores.

### 2. Frontend (puerto 4200)

```bash
cd FrontEndNazarioFull
npm install
ng serve
```

Abre http://localhost:4200

## Pruebas

- Backend: `cd BackendIbero06` y `npm test` (Jest + Supertest; requiere el backend y MongoDB activos)
- Frontend: `cd FrontEndNazarioFull` y `ng test` (Karma + Jasmine)

## Autor

Alejandro González – [@alejogonzadev](https://github.com/alejogonzadev)