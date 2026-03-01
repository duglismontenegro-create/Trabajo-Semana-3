# 🎭 Dashboard de Gestión Cultural - Teatro & Arte
Este proyecto es una plataforma interactiva para la gestión de eventos culturales, desarrollada con **React 18** y **TypeScript**.

## 🚀 Funcionalidades Implementadas
* **Data Fetching Eficiente**: Uso de `useEffect` con `AbortController` para cargar la cartelera de obras sin fugas de memoria.
* **Estado Global y Local**: Manejo de estados de carga (`loading`) y error para una mejor experiencia de usuario.
* **Polling en Tiempo Real**: Sistema de actualización automática para ventas de boletos en vivo.
* **Custom Hooks**: Lógica reutilizable mediante `useFetch` con soporte para tipos genéricos `<T>`.

## 🛠️ Tecnologías
* **React + Vite**: Para un entorno de desarrollo ultra rápido.
* **TypeScript**: Tipado estricto de interfaces (`ObraCultural`, `StatsCultura`).
* **CSS Modules**: Estilos modernos y escalables.

## 📋 Estructura del Proyecto
- `src/components`: Componentes visuales (Dashboard, ItemList, etc.).
- `src/hooks`: Lógica de efectos secundarios y fetch.
- `src/types`: Definiciones de interfaces TypeScript.
- `src/utils`: Funciones de API simulada.