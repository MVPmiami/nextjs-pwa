if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').then(function(registration) {
    console.log('SW registered: ', registration);
  }).catch(function(error) {
    console.log('SW registration failed: ', error);
  });
}
