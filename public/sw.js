const CACHE_NAME = 'crypto-queens-v1.0.0';
const STATIC_CACHE_NAME = 'crypto-queens-static-v1.0.0';
const DYNAMIC_CACHE_NAME = 'crypto-queens-dynamic-v1.0.0';

// Static assets to cache
const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/_next/static/css/',
  '/_next/static/js/',
];

// API routes to cache
const API_ROUTES = [
  '/api/frames/play',
  '/api/frames/image',
  '/api/leaderboard',
  '/api/tournaments',
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('Service Worker: Install');
  
  event.waitUntil(
    caches.open(STATIC_CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        console.log('Service Worker: Static assets cached');
        return self.skipWaiting();
      })
      .catch((error) => {
        console.error('Service Worker: Failed to cache static assets', error);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activate');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE_NAME && cacheName !== DYNAMIC_CACHE_NAME) {
              console.log('Service Worker: Deleting old cache', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('Service Worker: Activated');
        return self.clients.claim();
      })
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }
  
  // Skip chrome-extension and other non-http requests
  if (!url.protocol.startsWith('http')) {
    return;
  }
  
  event.respondWith(
    handleRequest(request)
  );
});

async function handleRequest(request) {
  const url = new URL(request.url);
  
  try {
    // Handle API routes with network-first strategy
    if (url.pathname.startsWith('/api/')) {
      return await networkFirst(request);
    }
    
    // Handle static assets with cache-first strategy
    if (url.pathname.startsWith('/_next/static/') || 
        url.pathname.startsWith('/icons/') ||
        url.pathname.endsWith('.png') ||
        url.pathname.endsWith('.jpg') ||
        url.pathname.endsWith('.jpeg') ||
        url.pathname.endsWith('.svg') ||
        url.pathname.endsWith('.ico')) {
      return await cacheFirst(request);
    }
    
    // Handle HTML pages with network-first strategy
    if (request.headers.get('accept')?.includes('text/html')) {
      return await networkFirst(request);
    }
    
    // Default to network-first for other requests
    return await networkFirst(request);
    
  } catch (error) {
    console.error('Service Worker: Error handling request', error);
    
    // Return offline page for navigation requests
    if (request.mode === 'navigate') {
      return await caches.match('/offline.html') || 
             new Response('Offline - Please check your connection', {
               status: 503,
               statusText: 'Service Unavailable'
             });
    }
    
    // Return cached version or error for other requests
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    
    return new Response('Network error', {
      status: 503,
      statusText: 'Service Unavailable'
    });
  }
}

// Cache-first strategy - check cache first, fallback to network
async function cacheFirst(request) {
  const cachedResponse = await caches.match(request);
  
  if (cachedResponse) {
    return cachedResponse;
  }
  
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      const cache = await caches.open(STATIC_CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    console.error('Service Worker: Network request failed', error);
    throw error;
  }
}

// Network-first strategy - try network first, fallback to cache
async function networkFirst(request) {
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      const cache = await caches.open(DYNAMIC_CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    console.log('Service Worker: Network failed, trying cache', error);
    
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    
    throw error;
  }
}

// Background sync for game data
self.addEventListener('sync', (event) => {
  if (event.tag === 'game-sync') {
    event.waitUntil(syncGameData());
  }
});

async function syncGameData() {
  try {
    // Get pending game data from IndexedDB
    const pendingGames = await getPendingGames();
    
    for (const game of pendingGames) {
      try {
        await submitGameToAPI(game);
        await removePendingGame(game.id);
      } catch (error) {
        console.error('Service Worker: Failed to sync game', error);
      }
    }
  } catch (error) {
    console.error('Service Worker: Background sync failed', error);
  }
}

// Push notifications for tournaments and challenges
self.addEventListener('push', (event) => {
  if (!event.data) return;
  
  const data = event.data.json();
  
  const options = {
    body: data.body,
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    image: data.image,
    data: data.data,
    actions: data.actions || [],
    requireInteraction: data.requireInteraction || false,
    silent: data.silent || false,
    tag: data.tag || 'crypto-queens',
    timestamp: Date.now(),
    vibrate: [200, 100, 200],
    renotify: true,
    dir: 'ltr',
    lang: 'en'
  };
  
  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  const url = event.notification.data?.url || '/';
  
  event.waitUntil(
    clients.matchAll({ type: 'window' })
      .then((clientList) => {
        // Check if app is already open
        for (const client of clientList) {
          if (client.url.includes(self.location.origin)) {
            return client.focus().then(() => {
              return client.navigate(url);
            });
          }
        }
        
        // Open new window
        return clients.openWindow(url);
      })
  );
});

// Helper functions for IndexedDB operations
async function getPendingGames() {
  // Implementation would use IndexedDB to get pending games
  return [];
}

async function submitGameToAPI(game) {
  // Implementation would submit game to API
  console.log('Submitting game to API:', game);
}

async function removePendingGame(gameId) {
  // Implementation would remove game from IndexedDB
  console.log('Removing pending game:', gameId);
}

// Periodic background sync for leaderboard updates
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'leaderboard-sync') {
    event.waitUntil(syncLeaderboard());
  }
});

async function syncLeaderboard() {
  try {
    const response = await fetch('/api/leaderboard');
    const data = await response.json();
    
    // Store leaderboard data in IndexedDB
    await storeLeaderboardData(data);
  } catch (error) {
    console.error('Service Worker: Failed to sync leaderboard', error);
  }
}

async function storeLeaderboardData(data) {
  // Implementation would store data in IndexedDB
  console.log('Storing leaderboard data:', data);
}
