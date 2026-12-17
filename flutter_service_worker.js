'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".vercel/project.json": "35742b80f1dc711c0d631245e788a7b8",
".vercel/README.txt": "2b13c79d37d6ed82a3255b83b6815034",
"assets/AssetManifest.bin": "d22c3e27e50c04de4cc9d965d67c3fbb",
"assets/AssetManifest.bin.json": "8653f3fb650abafef9d2ef0bfef02ad3",
"assets/AssetManifest.json": "a25a899824e9787e79db808b1768c40f",
"assets/assets/chess/board/bg_arena.jpg": "f73d7c86878e8c11ee44b3fbe23758f3",
"assets/assets/chess/board/board_frame.png": "221cbf1feefc992b6920a37d6264ecaf",
"assets/assets/chess/board/tile_dark.jpg": "2ef1d1d9f1948f0459e454123d21d438",
"assets/assets/chess/board/tile_light.jpg": "298ee984a9b5bdede346bfb039ae9e4a",
"assets/assets/chess/chess_bgm.mp3": "cf2ed52737de43dd167c224dfecc3ca0",
"assets/assets/chess/pieces/bB.png": "9c026262a6caffc034ca20414bb3cc53",
"assets/assets/chess/pieces/bB2.png": "fc0a1f69a01eb88b024ab11b4c03c2a2",
"assets/assets/chess/pieces/bK.png": "87ab35c0d607af4585e5a52a7aebc28e",
"assets/assets/chess/pieces/bN.png": "a8364757cb018a0a906601146e557f9f",
"assets/assets/chess/pieces/bN2.png": "a70c8ff5e001b139979ef62fe3f95a05",
"assets/assets/chess/pieces/bP1.png": "a08bfbde33bdca8a263e0a04ccffc4c9",
"assets/assets/chess/pieces/bP2.png": "e4f0a002ae43d5da7b58bde687dfcf01",
"assets/assets/chess/pieces/bP3.png": "5d1e8e2b6ad5bfbe62b4f557ab2872d2",
"assets/assets/chess/pieces/bP4.png": "9c0e3f7c10b725ef4d39bdb2ba2887c6",
"assets/assets/chess/pieces/bP5.png": "bb170e1777330508f6c2c1949e1d6bf4",
"assets/assets/chess/pieces/bP6.png": "122185269906f762656f8aad1bbb8122",
"assets/assets/chess/pieces/bP7.png": "1984d16431735355ff547b441489874d",
"assets/assets/chess/pieces/bP8.png": "2daabfcfafd40f39864e6d763a3e8a34",
"assets/assets/chess/pieces/bQ.png": "a41418331bce126e774ba8508abebb4e",
"assets/assets/chess/pieces/bR.png": "da41a10c628e9e39a4f480da5463fa30",
"assets/assets/chess/pieces/bR2.png": "dbb790532db1a8cc4797418544f2b3a9",
"assets/assets/chess/pieces/wB.png": "07c4086e3c31a516f97436894b0adbdd",
"assets/assets/chess/pieces/wB2.png": "fbdf9cc0f9f9f8e2488f747837e6fe0c",
"assets/assets/chess/pieces/wK.png": "61eb591bb6ab16a55992dd5239cfd229",
"assets/assets/chess/pieces/wN.png": "abce338174a4d32be3af00b4e601e8f9",
"assets/assets/chess/pieces/wN2.png": "26befda9452130a7cbdb3d63a69f1745",
"assets/assets/chess/pieces/wP1.png": "af297f45c36f3a78047ed547e1c15ad6",
"assets/assets/chess/pieces/wP2.png": "22d6b44b5ce1d4acdd7e6ac98b580530",
"assets/assets/chess/pieces/wP3.png": "aa57dcca19c71fa22d077907dcd2fab2",
"assets/assets/chess/pieces/wP4.png": "9ffce35af0a49cdb4995bb48de6df800",
"assets/assets/chess/pieces/wP5.png": "b15270dc49ce9145945918fcdb04a03e",
"assets/assets/chess/pieces/wP6.png": "c2042b4f5b751ebb236d8767a3eef730",
"assets/assets/chess/pieces/wP7.png": "a562d4b3814b55a3f112a9981178a227",
"assets/assets/chess/pieces/wP8.png": "dc30e2967ee4ddf807e779a4a53c846c",
"assets/assets/chess/pieces/wQ.png": "23f983d641f1be1abe42a85a24b58fcc",
"assets/assets/chess/pieces/wR.png": "6693ddf086d8fc82669d14ff04443493",
"assets/assets/chess/pieces/wR2.png": "9229747ddb0cd74d1d3aa51a1554ed21",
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
"assets/assets/v3/badges/badge_cadet.png": "e9a471005a4fb34cf64d1a2722d7b56c",
"assets/assets/v3/badges/badge_captain.png": "004c116ef1bc062c6a01fedbd09b6fa1",
"assets/assets/v3/badges/badge_chess_win.png": "4adb299ead664bf724432a21920242fd",
"assets/assets/v3/badges/badge_commander.png": "27c83733c92f1761fe90f10a13867527",
"assets/assets/v3/badges/badge_elite.png": "e05b8ba7af420b09f439361615f1c835",
"assets/assets/v3/badges/badge_locked.png": "eeb681d215626d8649395dfef8073e1d",
"assets/assets/v3/badges/badge_recruit.png": "e4386d734e6308bf7450965a718ab5d0",
"assets/assets/v3/badges/badge_scout.png": "2c6b05bf5f086f9598940596045dc8d3",
"assets/assets/v3/badges/badge_streak100.png": "744abd6358f02021b43fdaffcaf63d13",
"assets/assets/v3/badges/badge_streak30.png": "a5594be97e2b777f5d6552b874208b02",
"assets/assets/v3/badges/badge_streak7.png": "50e3deb39863752b89dce77b6b9a02a3",
"assets/assets/v3/badges/badge_words500.png": "0c501684f2d605fd479dd8301e59d434",
"assets/assets/v3/fx/flare_burst.png": "9f605460a4513af38fec146792d9f01b",
"assets/assets/v3/fx/flare_burst_gold.png": "3e1b0f4c05a9feb5da30093d18ccb273",
"assets/assets/v3/fx/flare_burst_red.png": "a40f8633b5e8ed619f2851ecb59e82ed",
"assets/assets/v3/fx/flare_rise.png": "b12a6dd1499d73eeb92745e5aa29cd71",
"assets/assets/v3/fx/fx_correct.png": "5e4a0f120b1d0ee203651daa1f732270",
"assets/assets/v3/fx/fx_wrong.png": "67da7190e5a88148954a9a67ebcfdf86",
"assets/assets/v3/splash/splash_bg.jpg": "12ec3fb94529423281ca455f5393c8c8",
"assets/assets/v3/splash/splash_emblem.png": "e3f6ff8c8cbd44a7b356e8687207e4fa",
"assets/assets/v3/splash/splash_rays.png": "f6b35c4c131e47512550f96c76eeaed5",
"assets/assets/v3/splash/splash_smoke.png": "dc8137f75bab22173ec5f401f0c24ab4",
"assets/assets/v3/ui/ic_ai_tutor.png": "d929ebd10a53dda2b229a621e4f2599e",
"assets/assets/v3/ui/ic_alphabet.png": "7ba08bdd8aeb0b41af3ceb02bb7e820d",
"assets/assets/v3/ui/ic_chess.png": "e40f4b1d8bc65adca86d344c400f1e56",
"assets/assets/v3/ui/ic_gem.png": "66a817cfab89c574959671aa778317a7",
"assets/assets/v3/ui/ic_heart.png": "72af930cb45d507bffd0146a0bbe9811",
"assets/assets/v3/ui/ic_league.png": "facbcf98741286ca2f941eb642ea7b25",
"assets/assets/v3/ui/ic_learn.png": "bff0e3534d1b3947535cb8900ea6a8bd",
"assets/assets/v3/ui/ic_listen.png": "6303ed30d3f5dc239e56d2871c243680",
"assets/assets/v3/ui/ic_listen_off.png": "330d83729ab52a1ca0cafdf5245b1c72",
"assets/assets/v3/ui/ic_missions.png": "c4f205edc9bf6b125bf1902cee01c13f",
"assets/assets/v3/ui/ic_mistakes.png": "63d4ead3ea468cc5f893cae4eb7423e7",
"assets/assets/v3/ui/ic_practice.png": "083c310247c337dab3cb0528a834b4a4",
"assets/assets/v3/ui/ic_profile.png": "408d1eb3f560f50d83455397930fe5cb",
"assets/assets/v3/ui/ic_quests.png": "f09d0a3d89c2d96665d0630bed616353",
"assets/assets/v3/ui/ic_ranks.png": "dbafb29fa373c2b2833c01cc0f4a40e8",
"assets/assets/v3/ui/ic_review.png": "26a530cab208fd2cc0a2a212668f6e1c",
"assets/assets/v3/ui/ic_settings.png": "5c0695f336e3594e9b7e1690a4998f80",
"assets/assets/v3/ui/ic_shop.png": "e8f1f1c98227ba4df6c4d53abb14a775",
"assets/assets/v3/ui/ic_speak.png": "9865cc56ca885dca7340177d229bc2b9",
"assets/assets/v3/ui/ic_speak_off.png": "09f880e7484ec8d4570e25b812384cf5",
"assets/assets/v3/ui/ic_streak.png": "461cbbb712881386965cb57a7cef0d38",
"assets/assets/v3/ui/ic_talk.png": "6e3c7bde2cf94ab99a68af3b94094ccd",
"assets/assets/v3/ui/ic_versus.png": "a0dcfb91b886b9f0c324337c75ca2f07",
"assets/assets/v3/ui/ic_wordbook.png": "b1cef07e9e3b1826932b20818fa20d90",
"assets/assets/v3/ui/ic_writing.png": "7223742e76d1a3bb48c8f85b8dd51c04",
"assets/assets/v3/ui/ic_xp.png": "1e62d132dd8d15f435950b8ac4b3e7be",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "5c69e923fb3e2cb1ea81cb7f3ed5b7e7",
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
"flutter_bootstrap.js": "e0e4bc80c2fafdeaaac1551368242f49",
"icons/apple-touch-icon.png": "1b5bc328a89e9298c108272a08294d3a",
"icons/Icon-192.png": "311a0f79d3feb709050fb5320853ab42",
"icons/Icon-512.png": "ad1f67b2b39c52fa3fd5a07126c559d8",
"icons/Icon-maskable-192.png": "311a0f79d3feb709050fb5320853ab42",
"icons/Icon-maskable-512.png": "ad1f67b2b39c52fa3fd5a07126c559d8",
"index.html": "25e0772dd12689964f7d4a14fb7ecb7b",
"/": "25e0772dd12689964f7d4a14fb7ecb7b",
"main.dart.js": "41095e13916224d41c23f91fc32bdc39",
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
