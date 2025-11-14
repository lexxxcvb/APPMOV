# Sistema de Citas Médicas - Frontend

Frontend desarrollado con Vue.js 3, TypeScript, Vite, Element Plus y Tailwind CSS.

## 🚀 Tecnologías

- **Vue.js 3** - Framework progresivo
- **TypeScript** - Tipado estático
- **Vite** - Build tool rápido
- **Element Plus** - Componentes UI
- **Tailwind CSS** - Framework CSS utility-first
- **Vue Router** - Enrutamiento
- **Pinia** - Gestión de estado
- **Axios** - Cliente HTTP

## 📦 Instalación

```bash
npm install
```

## 🏃 Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 🏗️ Build

```bash
npm run build
```

## 📁 Estructura del Proyecto

```
src/
├── views/          # Vistas principales
│   ├── HomeView.vue
│   ├── PacientesView.vue
│   ├── MedicosView.vue
│   └── CitasView.vue
├── services/       # Servicios API
│   └── api.ts
├── router/         # Configuración de rutas
│   └── index.ts
├── App.vue         # Componente raíz
├── main.ts         # Punto de entrada
└── style.css       # Estilos globales
```

## 🔌 Configuración de API

El frontend está configurado para conectarse a la API de FastAPI en `http://localhost:8000`.

Para cambiar la URL de la API, edita `src/services/api.ts`.

## 📝 Notas

- Asegúrate de que el backend FastAPI esté corriendo antes de iniciar el frontend
- El proxy de Vite está configurado para redirigir `/api/*` al backend

