const CACHE_NAME = 'app-shell-v2';
const CACHE_DYNAMIC = 'app-dynamic-v2';

// Archivos críticos del App Shell (se cachean en la instalación)
const APP_SHELL = [
    '/',
    '/index.html',
    '/manifest.json',
    '/products.json', 
    '/images/pollito1.jfif',
    '/images/pollo4.jfif',
    '/images/pollito2.jfif',
    '/images/Pinguino1.jfif',
    '/images/pollito6.jfif',
    '/images/pinguno3.jfif',
    '/images/pollo3.jfif',
    '/images/pinguno2.jfif',
    '/images/pollito5.jfif',
    '/src/App.css',
    '/src/index.css',
    '/src/main.jsx',
];

// Instalación: cachea el App Shell
self.addEventListener('install', event => {
    console.log('[SW] Instalando Service Worker...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('[SW] Cacheando App Shell');
                return cache.addAll(APP_SHELL);
            })
            .then(() => self.skipWaiting())
    );
});

// Activación: limpia cachés antiguos
self.addEventListener('activate', event => {
    console.log('[SW] Activando Service Worker...');
    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys.map(key => {
                    if (key !== CACHE_NAME && key !== CACHE_DYNAMIC) {
                        console.log('[SW] Eliminando caché antiguo:', key);
                        return caches.delete(key);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

// Estrategia: Cache First para assets, Network First para datos
self.addEventListener('fetch', event => {
    const { request } = event;
    const url = new URL(request.url);

    // Solo interceptar peticiones del mismo origen
    if (url.origin !== location.origin) {
        return;
    }

    // Estrategia Cache First para assets estáticos (JS, CSS, imágenes)
    if (
        request.destination === 'script' ||
        request.destination === 'style' ||
        request.destination === 'image' ||
        request.destination === 'font'
    ) {
        event.respondWith(cacheFirst(request));
        return;
    }

    // Estrategia Network First para JSON y documentos
    if (
        request.destination === 'document' ||
        url.pathname.endsWith('.json')
    ) {
        event.respondWith(networkFirst(request));
        return;
    }

    // Por defecto: Cache First
    event.respondWith(cacheFirst(request));
});

// Cache First: busca en caché primero, si no hay red
async function cacheFirst(request) {
    const cache = await caches.open(CACHE_DYNAMIC);
    const cached = await cache.match(request);

    if (cached) {
        return cached;
    }

    try {
        const response = await fetch(request);
        // Cachear respuestas exitosas
        if (response.ok) {
            cache.put(request, response.clone());
        }
        return response;
    } catch (error) {
        // Si falla, intenta devolver el index.html (para navegación)
        if (request.destination === 'document') {
            return caches.match('/index.html');
        }
        throw error;
    }
}

// Network First: intenta red primero, luego caché
async function networkFirst(request) {
    const cache = await caches.open(CACHE_DYNAMIC);

    try {
        const response = await fetch(request);
        // Cachear respuestas exitosas
        if (response.ok) {
            cache.put(request, response.clone());
        }
        return response;
    } catch (error) {
        const cached = await cache.match(request);
        if (cached) {
            return cached;
        }

        // Si es un documento y no hay caché, devolver index.html
        if (request.destination === 'document') {
            return caches.match('/index.html');
        }

        throw error;
    }
}