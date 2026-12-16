'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".vercel/project.json": "35742b80f1dc711c0d631245e788a7b8",
".vercel/README.txt": "2b13c79d37d6ed82a3255b83b6815034",
"assets/AssetManifest.bin": "6ce396d63000a98844e4fe068315eea6",
"assets/AssetManifest.bin.json": "5720c9b1e8a9a6cf2428177db99186f3",
"assets/AssetManifest.json": "08e8e1d4f6de34ee61c0fcb873454a08",
"assets/assets/chess/board/bg_arena.jpg": "f73d7c86878e8c11ee44b3fbe23758f3",
"assets/assets/chess/board/board_frame.png": "5f516e012d82d1ea8e64fe3d7b3fe040",
"assets/assets/chess/board/tile_dark.jpg": "2ef1d1d9f1948f0459e454123d21d438",
"assets/assets/chess/board/tile_light.jpg": "298ee984a9b5bdede346bfb039ae9e4a",
"assets/assets/chess/chess_bgm.mp3": "cf2ed52737de43dd167c224dfecc3ca0",
"assets/assets/chess/pieces/bB.png": "2d74e6276bc5b413af27b36fe0e6ed72",
"assets/assets/chess/pieces/bB2.png": "20ae507882acedc087461a77c76e4178",
"assets/assets/chess/pieces/bK.png": "e4d7d49ef5739b8fe118c8ac9e5a7e1f",
"assets/assets/chess/pieces/bN.png": "c4c6aec1fc7ef4ebb1565a7650e2500d",
"assets/assets/chess/pieces/bN2.png": "bcdbf869a26fe89560a29559ff0d2887",
"assets/assets/chess/pieces/bP1.png": "d687b06d2f525f1774f8a5ddee1420d8",
"assets/assets/chess/pieces/bP2.png": "5c52e7d6f80b81c424ab8c8da1666c2e",
"assets/assets/chess/pieces/bP3.png": "c712c50d4fc02f3f447f7c9cd34d934b",
"assets/assets/chess/pieces/bP4.png": "e46809f7ade520fe992db2b27323a2b2",
"assets/assets/chess/pieces/bP5.png": "865502eafb03f4776c3873632fb4ab0d",
"assets/assets/chess/pieces/bP6.png": "e63c2f12afc82d849552811e60099e0f",
"assets/assets/chess/pieces/bP7.png": "9a1f772e6d44313a0ece140141130936",
"assets/assets/chess/pieces/bP8.png": "744f9fb1d61c1597d9b29675c23dac48",
"assets/assets/chess/pieces/bQ.png": "00df85adf6f8664b30cf7dac79a09a87",
"assets/assets/chess/pieces/bR.png": "1235520de23e9e0638211c78eab6ee6a",
"assets/assets/chess/pieces/bR2.png": "b6a290c5bbe2f780a1012bb7add081f3",
"assets/assets/chess/pieces/wB.png": "ea9a4b4b406af7e0495cb6180b6d5dcd",
"assets/assets/chess/pieces/wB2.png": "a5c648141e141f89226076c7add3877e",
"assets/assets/chess/pieces/wK.png": "941b3e8d4eedc40bf93f22188cbcc6fb",
"assets/assets/chess/pieces/wN.png": "e108f25534b6cbbca010be952b1efee3",
"assets/assets/chess/pieces/wN2.png": "1304141e06337eb021cbee4d26eb7152",
"assets/assets/chess/pieces/wP1.png": "2c32e476d6afb7af7cd1218ab820e5cf",
"assets/assets/chess/pieces/wP2.png": "10ab9629e6f56e0aa092969aac64c692",
"assets/assets/chess/pieces/wP3.png": "109ccd499ec94eb3e27d322e67e3ac74",
"assets/assets/chess/pieces/wP4.png": "7fa59e97f6c53f97dc378a3f9d709d2f",
"assets/assets/chess/pieces/wP5.png": "6c1aa2dcea0f27fda1d3964613ee0e88",
"assets/assets/chess/pieces/wP6.png": "570c2b4396d91978cbef0408671ff9d6",
"assets/assets/chess/pieces/wP7.png": "580c3e690ce34a0ff251b05562db0334",
"assets/assets/chess/pieces/wP8.png": "e275df85d5a742d60325e8600171a9d1",
"assets/assets/chess/pieces/wQ.png": "b7d463f5ccff3274186530b6d2d78a90",
"assets/assets/chess/pieces/wR.png": "d41059595a7c447585c260968eb87bfb",
"assets/assets/chess/pieces/wR2.png": "8498642cfebfe38dfd157852ac70aa54",
"assets/assets/chess/sfx/check.mp3": "d4a0938ef9ba1863e75e24a00932a1b6",
"assets/assets/chess/sfx/chomp.mp3": "de2e17210b64ca26ab66037c6ea3a42e",
"assets/assets/chess/sfx/gas.mp3": "f61aa8579a78cc2af6e572d108727781",
"assets/assets/chess/sfx/grapple.mp3": "33b55d8192ca1a93079c781487e64ea1",
"assets/assets/chess/sfx/roar.mp3": "7452dfa039cc31acd0680c6bb9cdd2fc",
"assets/assets/chess/sfx/slash.mp3": "aea6a835b7d0f9fad6f4cc1761dc57ce",
"assets/assets/chess/sfx/steam.mp3": "8b23eacba8d2ead372d775eef0599399",
"assets/assets/chess/sfx/stomp.mp3": "22813d11f2e158f201f2a1ccf8174365",
"assets/assets/chess/sfx/win.mp3": "3d85040ea740b36bf03b209ccb2a8df5",
"assets/assets/content/en.json": "2a3a2289716dcea5be7afdefa64cd195",
"assets/assets/content/ja.json": "e2760527426c561dbaae67112f9e53c1",
"assets/assets/content/ko.json": "f7930540f4aa67ec54b10bbe1203f275",
"assets/assets/content/mnemonics.json": "8e035cb58622774ac7ee420826542336",
"assets/assets/content/skin.json": "e257fa325b7f36c29470cee0c22ef4c1",
"assets/assets/content/strokes.json": "1f2b575c183b3513a9e9a7c397f00e27",
"assets/assets/content/STROKES_LICENSE.txt": "02cb114598f97ef47828c00614af0563",
"assets/assets/content/zh.json": "4b951ada0e7399a83996277589c455f5",
"assets/assets/skins/aot/images/app_icon.png": "2364db48e7a39847709b10756ec8fd62",
"assets/assets/skins/aot/images/bg_main.jpg": "8255bdaaea4090ac4623897ca0106246",
"assets/assets/skins/aot/images/bg_wings.jpg": "58213d51463ad7af88ff429394f69c19",
"assets/assets/skins/aot/images/char_eren_idle.png": "7227ed48b0f8db2baf45aff2ef05bf58",
"assets/assets/skins/aot/images/char_erwin_idle.png": "67e6166d8118d71279fa386eaab37634",
"assets/assets/skins/aot/images/char_hange_idle.png": "acc3e80874c89cff7042f19494843aab",
"assets/assets/skins/aot/images/char_hange_talk.png": "58d2d09da0e833ab731f526ac4862e32",
"assets/assets/skins/aot/images/char_levi_cheer.png": "e3df33e6f45b18ba512c7213ee427bfc",
"assets/assets/skins/aot/images/char_levi_idle.png": "1d687a11076f0379893a2fdf64a62310",
"assets/assets/skins/aot/images/char_levi_point.png": "675226f0f9eb9719f96c92f49e1833a5",
"assets/assets/skins/aot/images/char_levi_salute.png": "6b68d9e31c76ef2571cb8261372bca83",
"assets/assets/skins/aot/images/char_levi_talk.png": "7a11c7961b1e1c8712800001de594250",
"assets/assets/skins/aot/images/char_sasha_cheer.png": "33a696f5d8a485685e5e633cf7c91f70",
"assets/assets/skins/aot/images/char_sasha_idle.png": "7caf1e0dbe518d87794f100b0092e2dc",
"assets/assets/skins/aot/sfx/achievement.mp3": "ffac2974129678c94ca603e3eeb33c21",
"assets/assets/skins/aot/sfx/chest.mp3": "7271c567e20ce965be364015cc768335",
"assets/assets/skins/aot/sfx/coin.mp3": "09d54b21a567aa3ff2852aa09a8e5ae1",
"assets/assets/skins/aot/sfx/complete.mp3": "8e1fd55b8127167e73ed7226655b82c3",
"assets/assets/skins/aot/sfx/correct.mp3": "46f7a472b621ccef5488c250b41e6f83",
"assets/assets/skins/aot/sfx/daily_goal.mp3": "bd7e038bc1dc3366854f1d2c65d4d88e",
"assets/assets/skins/aot/sfx/levelup.mp3": "2b18e9853399992c87627ea7203f00d3",
"assets/assets/skins/aot/sfx/lose.mp3": "918ae731980ae8af52fa59ffafc43754",
"assets/assets/skins/aot/sfx/notify.mp3": "701028b4d629b161051d95d33b2ac2f9",
"assets/assets/skins/aot/sfx/select.mp3": "f48445e7f4171a7db088eba0583da227",
"assets/assets/skins/aot/sfx/swipe.mp3": "23fdf4a4a6cea0075d348ee5f9c135a6",
"assets/assets/skins/aot/sfx/tap.mp3": "ce55155be686ba1d54cea8429aefe9c2",
"assets/assets/skins/aot/sfx/wrong.mp3": "9ee53a8db449017e972f785b3211a682",
"assets/assets/skins/aot/video/vid_daily_goal.mp4": "f0ac4154f40f1d87417aea356eec847d",
"assets/assets/skins/aot/video/vid_lesson_perfect.mp4": "ed108aef6c6ff68be03f17c645bda4be",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "4b60e2c4b961157253a1b6cf4dab9291",
"assets/NOTICES": "bb8053ad63a900e861f117f5152a9014",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "6cfe36b4647fbfa15683e09e7dd366bc",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/chromium/canvaskit.js": "ba4a8ae1a65ff3ad81c6818fd47e348b",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"favicon.png": "fb43ff38bb2f46cb0c51dc0a6882f681",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "630747fa5a95a63839353f336e1e4635",
"icons/apple-touch-icon.png": "1b5bc328a89e9298c108272a08294d3a",
"icons/Icon-192.png": "311a0f79d3feb709050fb5320853ab42",
"icons/Icon-512.png": "ad1f67b2b39c52fa3fd5a07126c559d8",
"icons/Icon-maskable-192.png": "311a0f79d3feb709050fb5320853ab42",
"icons/Icon-maskable-512.png": "ad1f67b2b39c52fa3fd5a07126c559d8",
"index.html": "25e0772dd12689964f7d4a14fb7ecb7b",
"/": "25e0772dd12689964f7d4a14fb7ecb7b",
"main.dart.js": "0908589f71c706d4f7358fbedcb07726",
"manifest.json": "11cef6dcd2900779c712614b8eafffa5",
"version.json": "b17407d7b061352e64753e3afdf47a17"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
