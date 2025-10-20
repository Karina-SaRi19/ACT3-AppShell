if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then(registration => {
        console.log('✅ Service Worker registrado correctamente');
        console.log('Scope:', registration.scope);
        
        // Detectar actualizaciones
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          console.log('🔄 Nueva versión del SW encontrada');
          
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // Hay una nueva versión lista
              console.log('✨ Nueva versión disponible. Recarga para actualizar.');
              
              // Opcional: Mostrar notificación al usuario
              if (confirm('Hay una nueva versión disponible. ¿Recargar ahora?')) {
                window.location.reload();
              }
            }
          });
        });
      })
      .catch(err => {
        console.error('❌ Error al registrar el Service Worker:', err);
      });

    // Detectar cuando el SW está controlando la página
    navigator.serviceWorker.ready.then(() => {
      console.log('🎉 Service Worker activo y listo');
    });
  });

  // Detectar cambios en el estado online/offline
  window.addEventListener('online', () => {
    console.log('🌐 Conexión restaurada');
    document.body.classList.remove('offline');
  });

  window.addEventListener('offline', () => {
    console.log('📡 Sin conexión - Modo offline');
    document.body.classList.add('offline');
  });
}