# PWA App Shell: Pollitos & Pingüinos Shop

Este proyecto es una implementación de un App Shell funcional para una Aplicación Web Progresiva (PWA), construida con React (Vite) y CSS puro.

El objetivo es demostrar cómo el patrón App Shell permite una carga instantánea y funcionalidad offline al separar la estructura de la aplicación (el shell o esqueleto) del contenido dinámico.

---

## 1. Estructura y Componentes del App Shell

La aplicación está diseñada con un diseño responsivo y se divide en los siguientes componentes estáticos que componen el esqueleto de la aplicación.

* **Estructura Base (`App.jsx`):** Contiene el layout principal que organiza los demás elementos.
* **Encabezado (`components/Header.jsx`):** La barra superior estática con el logo y acciones principales.
* **Menú Principal (`components/Menu.jsx`):** La barra lateral de navegación estática.
* **Pie de Página (`components/Footer.jsx`):** La sección inferior estática que incluye la etiqueta de **"Funciona sin conexión"**.
* **Contenido Dinámico (`components/ProductList.jsx`):** El área principal que carga datos de forma asíncrona.

---

## 2. Configuración PWA y Funcionamiento Offline

### A. Service Worker (`sw.js`)

El Service Worker implementa las estrategias de caché necesarias para el funcionamiento offline:

1.  **Caché de App Shell (`app-shell-v1`):** Utiliza una estrategia **Cache First**. Los archivos críticos y estáticos (HTML, manifiesto, bundles JS/CSS) se almacenan en caché durante la instalación para garantizar la disponibilidad inmediata offline.
2.  **Caché Dinámica (`app-dynamic-v1`):**
    * Assets estáticos (imágenes) usan **Cache First**.
    * Contenido dinámico (`products.json`) usa **Network First**, lo que significa que siempre intenta obtener la versión más reciente, pero recurre al caché si no hay conexión, permitiendo la carga de datos sin red.
3.  **Registro (`registerServiceWorker.jsx`):** Se encarga de registrar el Service Worker y de gestionar la detección de nuevas versiones de la aplicación.

### B. Archivo de Manifiesto (`public/manifest.json`)

El manifiesto está configurado para permitir la instalación de la PWA:

* **Nombre y Nombre Corto:** Define el título de la aplicación.
* **Íconos:** Incluye versiones de 192x192 y 512x512 píxeles.
* **`display: "standalone"`:** Permite que la aplicación se ejecute sin la interfaz de usuario del navegador.
* **Colores:** Define el color temático (`#1e40af`) y el color de fondo.

### C. Simulación de Contenido Dinámico

El componente `ProductList.jsx` simula la carga de datos desde una API al hacer un `fetch()` al archivo **`/products.json`**. Esta lista de productos se renderiza de forma fluida dentro del esqueleto del App Shell, demostrando la integración exitosa del contenido dinámico con la estructura estática.

---

## 3. Instrucciones de Prueba Offline

Para verificar el cumplimiento del requisito de funcionamiento sin conexión:

1.  **Cargar la PWA:** Ejecutar la aplicación en el navegador. Navegar por la página para asegurar que el Service Worker se instale y el contenido se cachee.
2.  **Activar Offline:**
    * Abrir las **Herramientas de Desarrollo** (F12 o clik derecho y luego Inspeccionar).
    * Ir a la pestaña **Network (Red)**.
    * Cambiar el modo a **"Offline"**.
    * O por el contrario, quedarse en la pantalla que esta y solo desactivar el internet o s red WiFi
3.  **Verificación:**
    * **Recarga la página (F5)** mientras se está en modo *Offline*.
    * La aplicación debe cargarse por completo, mostrando el **Header**, **Menu**, **Footer** y la **lista de productos** (desde el caché) sin errores de red.