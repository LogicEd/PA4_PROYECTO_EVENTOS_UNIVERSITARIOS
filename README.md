# UC Eventos - Plataforma de eventos universitarios

Proyecto de evaluación final del curso **Ingeniería Web**. La aplicación permite gestionar eventos académicos, participantes e inscripciones mediante React y una API REST simulada con JSON Server.

## Funcionalidades

- Registrar, visualizar, buscar, actualizar y eliminar eventos.
- Registrar estudiantes y docentes.
- Inscribir participantes en eventos.
- Consultar y cancelar inscripciones.
- Validar duplicidad de inscripción y capacidad máxima.
- Interfaz responsive y mensajes de carga, error y confirmación.
- Pruebas unitarias, de integración y funcionales.

## Tecnologías

React, React Router, Axios, Bootstrap, Vite, JSON Server, Jest, React Testing Library y Cypress.

## Requisitos

- Node.js 18 o superior.
- npm 9 o superior.

## Instalación y ejecución

```bash
npm install
npm start
```

El comando inicia simultáneamente:

- Frontend: http://localhost:5173
- API REST: http://localhost:3001

También se pueden iniciar por separado:

```bash
npm run server
npm run dev
```

## Pruebas

```bash
npm test
npm run test:coverage
npm run e2e:run
```

Para Cypress, el frontend y la API deben estar ejecutándose.

## Estructura principal

```text
src/
├── components/      # Componentes reutilizables
├── pages/           # Vistas asociadas a rutas
├── services/        # Consumo de la API con Axios
├── test/            # Pruebas Jest y React Testing Library
├── utils/           # Funciones auxiliares
├── App.jsx          # Configuración de rutas
└── main.jsx         # Punto de entrada
```

## Endpoints

| Método | Recurso | Uso |
|---|---|---|
| GET/POST | `/events` | Listar y registrar eventos |
| GET/PUT/DELETE | `/events/:id` | Consultar, actualizar o eliminar un evento |
| GET/POST | `/participants` | Listar y registrar participantes |
| GET/POST | `/enrollments` | Consultar y registrar inscripciones |
| DELETE | `/enrollments/:id` | Cancelar inscripción |

## Publicación en GitHub

1. Crear un repositorio vacío en GitHub.
2. Abrir una terminal dentro de esta carpeta.
3. Ejecutar:

```bash
git remote add origin https://github.com/USUARIO/uc-eventos.git
git branch -M main
git push -u origin main
```

Este proyecto ya contiene historial de commits. Verificarlo con:

```bash
git log --oneline
```

## Integrantes

- Apellido y nombre 1
- Apellido y nombre 2
- Apellido y nombre 3
