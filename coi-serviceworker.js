/**
 * Cross-Origin Isolation Service Worker
 *
 * This service worker adds COOP and COEP headers to enable SharedArrayBuffer
 * on hosting platforms that don't allow setting response headers (like GitHub Pages).
 *
 * SharedArrayBuffer is required by sql.js WASM for optimal performance.
 *
 * Based on: https://github.com/nicobrinkkemper/coi-serviceworker
 * License: MIT
 */

// Replaced by CopyEmbeddedAssets with hashes of the actual exported files.
const OFFLINE_ASSETS = [{"path":"beads.sqlite3","sha256":"c3511f8be089c5a1c6fa1c96f40d2235d7f4a17c7b6c10e559e9733737a130f6"},{"path":"beads.sqlite3.config.json","sha256":"9ae71dc1201515cadaefe4f753b44734fba7df858bce3d836e9ac2ae9af9c6e6"},{"path":"charts.js","sha256":"ecfec4656efbaa5e6647c09c9915d8d8855f0447e76ba96514a14dc29b85bbe6"},{"path":"chunks/00000.bin","sha256":"89bba87019b7ebdb320c9f9e03f4bd6e2c41852fba7cbb763736556b6907bf62"},{"path":"chunks/00001.bin","sha256":"2446ac971021eaddf35055b2ad6c57c8a27b357bfd098bac8a2ffbd2066b7f5e"},{"path":"chunks/00002.bin","sha256":"47196d48851b554c407063a6a04bbb71a6644eb5845eeaa0b1b8c2eb269e7683"},{"path":"chunks/00003.bin","sha256":"faf0b7e257f4d9408e09caab3a56bd6e5e37b9e7c5cb3a1869623eb3951387fd"},{"path":"chunks/00004.bin","sha256":"a51e725f07a00fc6efa4e3449399eafa2100bacc6fbaf97d6409abd4d52dd8a7"},{"path":"chunks/00005.bin","sha256":"3b41061cb6c1ade06c2675a509703b1989f021683f8bad80eb582819c4859964"},{"path":"chunks/00006.bin","sha256":"dfccb2db9f38adcab40541ec6a44697848f6342da5239b0f1857e45c16052383"},{"path":"chunks/00007.bin","sha256":"8cf91f5cbd4aa4177efe7da6f27794ce3dbeef2ccf591b66fd7807f3e7add2bd"},{"path":"chunks/00008.bin","sha256":"546e2d9687ed09535990d9f2d2ddc92ce864e6557153409e4bc16f11eaee9851"},{"path":"chunks/00009.bin","sha256":"1458230efe0f1160ce7dd74c0f0d3697085ddc3d8b5c9e3281d76bb36e264366"},{"path":"chunks/00010.bin","sha256":"e61eb9a70d09b242006ef2b219b86d5ceba3bbf0922ae291f6b1e5853f0e6c53"},{"path":"chunks/00011.bin","sha256":"a87f467c7c3a88d2d861a0fb99f2095105d4a2edfcfa7ae2dc2d9812c9548081"},{"path":"chunks/00012.bin","sha256":"682873c8df3ac3221444ce533b9b587800b31aa779dd06e11d09510dd9ec5f1e"},{"path":"chunks/00013.bin","sha256":"377cd4a074e795f7f02e07a94c602a4f4644aef4d26a34f16f9b022cced493c8"},{"path":"chunks/00014.bin","sha256":"603d03cd4a5fd633d3134381b792d2c1add580e1b6f6fdc2949bfdef5d7015fc"},{"path":"chunks/00015.bin","sha256":"e1b6358f422e362ef21e074a382bfb711be18cb2a3d362f0bc54bea1c559cd85"},{"path":"chunks/00016.bin","sha256":"9465a4bdde9fd632c954c5cb20fe414225478bd549271a31ecaa4ecd949ffb51"},{"path":"chunks/00017.bin","sha256":"c702b99470bb401b033c18a81f97ec8665be9632e0906dd8a3d7abf6e947416a"},{"path":"chunks/00018.bin","sha256":"8799e27bd00ab91190f4a267fc601ab57447808b7acc1e3197d1eaeff7fc8c7d"},{"path":"chunks/00019.bin","sha256":"fb87e8074ac67921413f4c9700a58b2799c914bab0bcde04d2c84c9f2f8103ed"},{"path":"chunks/00020.bin","sha256":"b40d2bb4bd8c0877dfd902734ec0e7b67207589c52599d26c5535ad16eca9ac0"},{"path":"chunks/00021.bin","sha256":"451b7ae857bce6f4cb8183a091bd6faf4aca0f92f40961d3c24cdce2fe10f991"},{"path":"data/forecast.json","sha256":"07803f012f8fc7a25abafe3ab4127b665ef44dcfc2892803b3cf5a2db814e4dd"},{"path":"data/graph_layout.json","sha256":"c4c791e2b87483de5ad2001dd09b1b9cd3b99795dead668bdda7be388dbfe3dd"},{"path":"data/history.json","sha256":"b9ae4191846c2b55b933005c021620d2eadcb79f9bcbbb1c65d53b9bb75f4693"},{"path":"data/labels.json","sha256":"298295fb1be88631f130ce878a9cd667625c5e796a95dfcb6b7b0488012aeb5f"},{"path":"data/meta.json","sha256":"0c8c46d3fbe905694dd01b60da82ac229e8840d39d85a21e9fb7301d69cad6b5"},{"path":"data/project_health.json","sha256":"17f5895c3ced75377c6da144d5d79067b205b9c36b21ec31f1f018ef643a9313"},{"path":"data/suggestions.json","sha256":"db3e1c1080120e177df808fafe7bee7f73b0af1445da6b26e9251bfba58f9bea"},{"path":"data/triage.json","sha256":"03c8059374f6347f3f720b9eb56ffd5341ed74853825050b066d82dd61183577"},{"path":"graph.js","sha256":"efcff0735e3b4f4e7ad054fac7de0b1b634c6409e0e82463d08944cc40b35ca6"},{"path":"head_init.js","sha256":"73cc63cc8b81f6dfd20408410b19a5b88f067d2ba6548f79982bb0640b12c01b"},{"path":"hybrid_scorer.js","sha256":"aad97a989b952db1c478007293d7c4640a692093887f5d9c6e1c58a6ca6a3e83"},{"path":"index.html","sha256":"2b833985695146d6809c9d2bb6f767d5cbf7f53e8e1fc8a746258bff5ff3309f"},{"path":"styles.css","sha256":"f85cce6e6c06cf4aba5ea306e4279c536011e3d0231003a5d3140aaba8bffda6"},{"path":"vendor/MANIFEST.json","sha256":"69067b448f0e68e82644cf6b50c7f5882201c48645f0f30a34df981535bf3a50"},{"path":"vendor/alpine-collapse.min.js","sha256":"c7661d4e2cf0465e3cd693190debb5f592ac72dcc4cfe650581273767558b27b"},{"path":"vendor/alpine.min.js","sha256":"689f513978d11d69f4d33794f7296c9a586a2e55de79bb447cddbc3f474f9f07"},{"path":"vendor/bv_graph.js","sha256":"ea350f3f11f97a76d96ff0d20cca66a576462da1b15e47c76b94871cc1b3b2c5"},{"path":"vendor/bv_graph_bg.wasm","sha256":"bc9ef6787d4621bf088e7f392e2c3231fbdbf508b7ecd0ae91d6e6765fbd201d"},{"path":"vendor/chart.umd.min.js","sha256":"d2af8974e95271638772e9e9524db5b9a6f58d6ec2d5d781400447b4a31c681e"},{"path":"vendor/d3.v7.min.js","sha256":"f2094bbf6141b359722c4fe454eb6c4b0f0e42cc10cc7af921fc158fceb86539"},{"path":"vendor/dompurify.min.js","sha256":"ea4b09082ca4ba0ae71be6431a097678751d0453b9c52a4d2c7c39a2166ed9fc"},{"path":"vendor/force-graph.min.js","sha256":"af9324ce63bb87f330643c04a9062ca17b3be32826234012197ced595eb0f83a"},{"path":"vendor/inter-variable.woff2","sha256":"4bfb027b313b0487d4e2f1c3d2781d4011f8155b46744ad5799077dc103e8f0b"},{"path":"vendor/jetbrains-mono-regular.woff2","sha256":"f1a7a03672cdd494ce0d5543fac6e4360fe22403c6de297fdc2e55a815f7baff"},{"path":"vendor/marked.min.js","sha256":"0a0fbf5ea62f007e7ede02d6f75b4eb142ee8acb310cd957ed566af3304c0bcc"},{"path":"vendor/mermaid.min.js","sha256":"14ea436bbe9bd7a5d52a69bd7ae256c9eb1b25963c1f2f30b700a3a491a4fda9"},{"path":"vendor/sql-wasm.js","sha256":"558a72c3ab3415d0e6d243cfd23f9d61543600d59054b4b7b8da3cd65f6b9fd4"},{"path":"vendor/sql-wasm.wasm","sha256":"d7e61b828523001f26ce0b3f88dabcf6c12e5e6edf80eb4f08b26ac7b946ff88"},{"path":"vendor/tailwindcss.js","sha256":"176e894661aa9cdc9a5cba6c720044cbbf7b8bd80d1c9a142a7c24b1b6c50d15"},{"path":"viewer.js","sha256":"129bc50e48a0358c4ed54daa41761194a8201675630167722a7bd714b85b192a"},{"path":"wasm_loader.js","sha256":"9ec6041062228b2580f0a66c3d57ee0169a80e38f18024db70dcf643776dcd74"}];
const CACHE_REVISION = '132a3a02d6fc18920bf61d3220614bf55d48f876284e6b535367f2f0196f6db4';
const CACHE_PREFIX = `beads-viewer-${self.registration.scope}-`;
const CACHE_NAME = CACHE_PREFIX + CACHE_REVISION;

function cacheKey(request) {
  const url = new URL(request.url || request, self.registration.scope);
  // These parameters only defeat intermediary caches; file identity is bound
  // above. Preserve other query parameters and separate Pages project scopes.
  url.searchParams.delete('_t');
  url.searchParams.delete('v');
  if (url.pathname.endsWith('/')) url.pathname += 'index.html';
  return url.href;
}

// Headers needed for cross-origin isolation.
// All static viewer assets are self-contained on the same origin, so 'require-corp'
// + 'same-origin' enables SharedArrayBuffer across Safari/WebKit, Chrome, and Firefox.
const COI_HEADERS = {
  'Cross-Origin-Embedder-Policy': 'require-corp',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
};

/**
 * Check if the request should have COI headers added
 */
function shouldAddHeaders(request) {
  // Only add headers to same-origin requests
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    return false;
  }

  // Add headers to HTML and JS files
  const pathname = url.pathname;
  if (
    pathname.endsWith('.html') ||
    pathname.endsWith('.js') ||
    pathname.endsWith('/') ||
    pathname === ''
  ) {
    return true;
  }

  // Check accept header for HTML requests
  const accept = request.headers.get('Accept') || '';
  if (accept.includes('text/html')) {
    return true;
  }

  return false;
}

/**
 * Add COI headers to a response
 */
function addCOIHeaders(response) {
  // Clone the response and add headers
  const newHeaders = new Headers(response.headers);

  for (const [key, value] of Object.entries(COI_HEADERS)) {
    newHeaders.set(key, value);
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: newHeaders,
  });
}

// Install event
self.addEventListener('install', (event) => {
  console.log('[COI-SW] Installing service worker');
  event.waitUntil((async () => {
    if (!OFFLINE_ASSETS.length) throw new Error('Offline asset manifest missing');
    const cache = await caches.open(CACHE_NAME);
    for (const asset of OFFLINE_ASSETS) {
      const url = new URL(asset.path, self.registration.scope);
      const response = await fetch(url, {
        cache: 'no-store',
        headers: { 'X-BV-SW-PreCache': '1' },
      });
      if (!response.ok) throw new Error(`Offline asset unavailable: ${asset.path}`);
      const bytes = await response.clone().arrayBuffer();
      const digest = await crypto.subtle.digest('SHA-256', bytes);
      const hash = [...new Uint8Array(digest)].map(v => v.toString(16).padStart(2, '0')).join('');
      if (hash !== asset.sha256) throw new Error(`Offline asset changed: ${asset.path}`);
      await cache.put(cacheKey(url.href), response);
    }
    console.log('[COI-SW] Complete offline bundle cached:', CACHE_REVISION);
    await self.skipWaiting();
  })());
});

// Activate event
self.addEventListener('activate', (event) => {
  console.log('[COI-SW] Activating service worker');
  event.waitUntil((async () => {
    // Activation is only reached after every required asset was verified.
    // Retire this scope's obsolete bundles, preserving unrelated application
    // caches and the previous working bundle whenever installation fails.
    for (const name of await caches.keys()) {
      if (name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

// Fetch event - intercept requests and add COI headers
self.addEventListener('fetch', (event) => {
  const request = event.request;

  // Only process GET requests
  if (request.method !== 'GET') {
    return;
  }

  const url = new URL(request.url);
  if (url.pathname.startsWith('/__preview__/')) {
    return;
  }
  if (url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) {
    return;
  }

  event.respondWith(
    (async () => {
      try {
        const cache = await caches.open(CACHE_NAME);
        const key = cacheKey(request);
        // The active worker only serves its complete, hash-checked bundle.
        // A new export installs separately and switches clients after priming.
        let response = await cache.match(key);
        if (!response) {
          try {
            response = await fetch(request);
          } catch (error) {
            // An uncached optional resource may be unavailable offline. Return
            // a failed network response, without an unhandled worker promise
            // or invented success content. Other errors still surface below.
            if (!(error instanceof TypeError)) throw error;
            console.warn('[COI-SW] Resource unavailable:', request.url);
            return Response.error();
          }
          // Optional late-written data (history) remains available offline
          // after use. Failed/opaque responses never replace cached content.
          if (response.ok && response.type !== 'opaque') await cache.put(key, response.clone());
        }

        // Check if response is ok and we can modify it
        if (!response.ok || response.type === 'opaque') {
          return response;
        }

        // Add COI headers
        return shouldAddHeaders(request) ? addCOIHeaders(response) : response;
      } catch (error) {
        console.error('[COI-SW] Fetch error:', error);
        throw error;
      }
    })()
  );
});

// Message handler for control messages
self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
  }

  if (event.data === 'checkCOI') {
    event.ports[0].postMessage({
      crossOriginIsolated: self.crossOriginIsolated,
      coepHeader: COI_HEADERS['Cross-Origin-Embedder-Policy'],
      coopHeader: COI_HEADERS['Cross-Origin-Opener-Policy'],
    });
  }
});

console.log('[COI-SW] Service worker loaded');
