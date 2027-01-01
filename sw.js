/* 신화랑 놀자 서비스워커
   - 같은 주소(아이디.github.io)에 다른 놀자 앱이 함께 있어도 서로 건드리지 않게
     저장소 이름은 'myth-'로 시작하고, 옛 저장소를 지울 때도 'myth-'로 시작하는 것만 지워요.
   - 화면(index.html)은 인터넷이 되면 새로 받아 오고(최대 4초 기다림), 안 되면 저장해 둔 것을 써요.
   - 새 버전은 기다렸다가 화면의 [바꾸기]를 누르면 바꿔요. */
const CACHE = 'myth-v27.01.01.13.08';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-48.png', 'splash/0e0802.webp', 'splash/3a54d9.webp', 'splash/651289.webp', 'splash/6d0f16.webp', 'splash/a17b00.webp', 'splash/a4fba5.webp', 'splash/d0c6bc.webp', 'splash/dongle.woff2', 'splash/e203f7.webp'];
// 그림과 소리. 파일을 더하거나 빼면 이 목록도 고쳐요. 같은 이름으로 바꾸기만 하면 고치지 않아도 돼요
const MEDIA = ["friends/bear-1.webp", "friends/bear-2.webp", "friends/bear-3.webp", "friends/bear-4.webp", "friends/bear-5.webp", "friends/bear-5n.webp", "friends/bear-e.webp", "friends/bear-g.webp", "friends/bear-k.webp", "friends/bear-n.webp", "friends/cat-1.webp", "friends/cat-2.webp", "friends/cat-3.webp", "friends/cat-4.webp", "friends/cat-5.webp", "friends/cat-5n.webp", "friends/cat-e.webp", "friends/cat-g.webp", "friends/cat-k.webp", "friends/cat-n.webp", "friends/chicken-1.webp", "friends/chicken-2.webp", "friends/chicken-3.webp", "friends/chicken-4.webp", "friends/chicken-5.webp", "friends/chicken-5n.webp", "friends/chicken-e.webp", "friends/chicken-g.webp", "friends/chicken-k.webp", "friends/chicken-n.webp", "friends/dino-1.webp", "friends/dino-2.webp", "friends/dino-3.webp", "friends/dino-4.webp", "friends/dino-5.webp", "friends/dino-5n.webp", "friends/dino-e.webp", "friends/dino-g.webp", "friends/dino-k.webp", "friends/dino-n.webp", "friends/dog-1.webp", "friends/dog-2.webp", "friends/dog-3.webp", "friends/dog-4.webp", "friends/dog-5.webp", "friends/dog-5n.webp", "friends/dog-e.webp", "friends/dog-g.webp", "friends/dog-k.webp", "friends/dog-n.webp", "friends/dragon-1.webp", "friends/dragon-2.webp", "friends/dragon-3.webp", "friends/dragon-4.webp", "friends/dragon-5.webp", "friends/dragon-5n.webp", "friends/dragon-e.webp", "friends/dragon-g.webp", "friends/dragon-k.webp", "friends/dragon-n.webp", "friends/frog-1.webp", "friends/frog-2.webp", "friends/frog-3.webp", "friends/frog-4.webp", "friends/frog-5.webp", "friends/frog-5n.webp", "friends/frog-e.webp", "friends/frog-g.webp", "friends/frog-k.webp", "friends/frog-n.webp", "friends/horse-1.webp", "friends/horse-2.webp", "friends/horse-3.webp", "friends/horse-4.webp", "friends/horse-5.webp", "friends/horse-5n.webp", "friends/horse-e.webp", "friends/horse-g.webp", "friends/horse-k.webp", "friends/horse-n.webp", "friends/monkey-1.webp", "friends/monkey-2.webp", "friends/monkey-3.webp", "friends/monkey-4.webp", "friends/monkey-5.webp", "friends/monkey-5n.webp", "friends/monkey-e.webp", "friends/monkey-g.webp", "friends/monkey-k.webp", "friends/monkey-n.webp", "friends/mouse-1.webp", "friends/mouse-2.webp", "friends/mouse-3.webp", "friends/mouse-4.webp", "friends/mouse-5.webp", "friends/mouse-5n.webp", "friends/mouse-e.webp", "friends/mouse-g.webp", "friends/mouse-k.webp", "friends/mouse-n.webp", "friends/ox-1.webp", "friends/ox-2.webp", "friends/ox-3.webp", "friends/ox-4.webp", "friends/ox-5.webp", "friends/ox-5n.webp", "friends/ox-e.webp", "friends/ox-g.webp", "friends/ox-k.webp", "friends/ox-n.webp", "friends/penguin-1.webp", "friends/penguin-2.webp", "friends/penguin-3.webp", "friends/penguin-4.webp", "friends/penguin-5.webp", "friends/penguin-5n.webp", "friends/penguin-e.webp", "friends/penguin-g.webp", "friends/penguin-k.webp", "friends/penguin-n.webp", "friends/pig-1.webp", "friends/pig-2.webp", "friends/pig-3.webp", "friends/pig-4.webp", "friends/pig-5.webp", "friends/pig-5n.webp", "friends/pig-e.webp", "friends/pig-g.webp", "friends/pig-k.webp", "friends/pig-n.webp", "friends/rabbit-1.webp", "friends/rabbit-2.webp", "friends/rabbit-3.webp", "friends/rabbit-4.webp", "friends/rabbit-5.webp", "friends/rabbit-5n.webp", "friends/rabbit-e.webp", "friends/rabbit-g.webp", "friends/rabbit-k.webp", "friends/rabbit-n.webp", "friends/sheep-1.webp", "friends/sheep-2.webp", "friends/sheep-3.webp", "friends/sheep-4.webp", "friends/sheep-5.webp", "friends/sheep-5n.webp", "friends/sheep-e.webp", "friends/sheep-g.webp", "friends/sheep-k.webp", "friends/sheep-n.webp", "friends/snake-1.webp", "friends/snake-2.webp", "friends/snake-3.webp", "friends/snake-4.webp", "friends/snake-5.webp", "friends/snake-5n.webp", "friends/tiger-1.webp", "friends/tiger-2.webp", "friends/tiger-3.webp", "friends/tiger-4.webp", "friends/tiger-5.webp", "friends/tiger-5n.webp", "friends/tiger-e.webp", "friends/tiger-g.webp", "friends/tiger-k.webp", "friends/tiger-n.webp", "friends/turtle-1.webp", "friends/turtle-2.webp", "friends/turtle-3.webp", "friends/turtle-4.webp", "friends/turtle-5.webp", "friends/turtle-5n.webp", "friends/turtle-e.webp", "friends/turtle-g.webp", "friends/turtle-k.webp", "friends/turtle-n.webp", "img/adhesive-bandage.webp", "img/baby-bottle.webp", "img/bear.webp", "img/bird.webp", "img/black-bird.webp", "img/blossom.webp", "img/bow-and-arrow.webp", "img/bread.webp", "img/butterfly.webp", "img/candle.webp", "img/cherry-blossom.webp", "img/chestnut.webp", "img/chipmunk.webp", "img/cloud.webp", "img/collision.webp", "img/cow.webp", "img/crescent-moon.webp", "img/crossed-swords.webp", "img/crown.webp", "img/droplet.webp", "img/eagle.webp", "img/ewe.webp", "img/feather.webp", "img/fire.webp", "img/fish.webp", "img/flexed-biceps.webp", "img/footprints.webp", "img/full-moon.webp", "img/garlic.webp", "img/gem-stone.webp", "img/goat.webp", "img/grapes.webp", "img/hammer.webp", "img/herb.webp", "img/hibiscus.webp", "img/key.webp", "img/lion.webp", "img/lotus.webp", "img/musical-note.webp", "img/musical-notes.webp", "img/olive.webp", "img/open-book.webp", "img/owl.webp", "img/oyster.webp", "img/pot-of-food.webp", "img/puzzle-piece.webp", "img/red-apple.webp", "img/rock.webp", "img/sailboat.webp", "img/scissors.webp", "img/scroll.webp", "img/seedling.webp", "img/sheaf-of-rice.webp", "img/snake.webp", "img/sparkles.webp", "img/speech-balloon.webp", "img/spiral-shell.webp", "img/sun-with-face.webp", "img/sun.webp", "img/swan.webp", "img/sweat-droplets.webp", "img/trident-emblem.webp", "img/troll.webp", "img/tulip.webp", "img/turtle.webp", "img/water-wave.webp", "img/wind-face.webp", "img/wolf.webp", "img/wrapped-gift.webp", "img/zzz.webp", "licenses/apache-2.0.txt", "licenses/bsd-d3-celestial.txt", "licenses/cc0-1.0.txt", "licenses/kogl-1.txt", "licenses/ofl-dongle.txt", "photo/거인과_싸우는_토르.webp", "photo/고양이_수레를_탄_프레이야.webp", "photo/고양이_조각.webp", "photo/그물을_든_로키.webp", "photo/깃털과_마음을_재는_저울.webp", "photo/낮의_신_다그.webp", "photo/덕흥리_벽화.webp", "photo/로마의_늑대.webp", "photo/말판_놀이를_하는_네페르타리.webp", "photo/매의_머리를_한_태양의_신.webp", "photo/메두사_보여_주기.webp", "photo/모래에_묻힌_스핑크스.webp", "photo/목마_행렬.webp", "photo/미다스의_딸.webp", "photo/베스_얼굴.webp", "photo/뿔나팔을_부는_헤임달.webp", "photo/사과_바구니를_든_이둔.webp", "photo/샘물을_보는_나르키소스.webp", "photo/손을_잡고_안내하는_아누비스.webp", "photo/슬레이프니르를_탄_오딘.webp", "photo/시스트럼.webp", "photo/아테네_은화.webp", "photo/에우리디케를_이끄는_오르페우스.webp", "photo/오디세우스와_세이렌.webp", "photo/오딘_그림.webp", "photo/웨자트_눈.webp", "photo/위그드라실_그림.webp", "photo/이시스_그림.webp", "photo/이카로스의_추락.webp", "photo/일월오봉도.webp", "photo/잠자는_거인.webp", "photo/제우스_머리.webp", "photo/천마도.webp", "photo/테세우스.webp", "photo/파란_쇠똥구리.webp", "photo/파란_악어_조각.webp", "photo/판도라의_상자.webp", "photo/페가수스를_탄_벨레로폰.webp", "photo/페르세포네의_귀환.webp", "photo/한라산.webp", "photo/헤임달과_무지개다리.webp", "snd/fx-0.wav", "snd/fx-1.wav", "snd/fx-2.wav", "snd/fx-5.wav", "snd/fx-7.wav", "snd/fx-start.wav"];
const checked = new Set();

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(CORE.map(f => new Request(f, { cache: 'reload' })));
    // 그림과 소리는 옛 저장소에 있으면 옮겨 쓰고, 없는 것만 여섯 개씩 받아요. 몇 개가 빠져도 앱은 설치돼요
    const left = [...MEDIA], old = (await caches.keys()).filter(k => k.startsWith('myth-') && k !== CACHE);
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (let f; (f = left.pop());) try {
        let hit; for (const k of old) hit = hit || await caches.match(new URL(f, self.registration.scope).href, { cacheName: k });
        if (hit) await c.put(f, hit); else await c.add(new Request(f, { cache: 'reload' }));
      } catch (err) {}
    }));
  }));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('myth-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if (isPage) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const net = await Promise.race([fetch(req.url, { cache: 'no-store' }), new Promise((_, no) => setTimeout(() => no(new Error('느림')), 4000))]);
        if (net && net.ok) { cache.put('index.html', net.clone()); return net; }
        throw new Error('실패');
      } catch (err) {
        return (await cache.match('index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }
  // 그림과 소리: 저장본을 바로 쓰고 뒤에서 새 파일을 받아 둬요. 파일만 바꿔 올려도 다음에 켤 때 바뀌어요
  if (/\/(friends|img|snd|photo)\//.test(url.pathname) && !checked.has(url.pathname)) {
    checked.add(url.pathname);
    e.waitUntil(fetch(req.url, { cache: 'no-cache' }).then(async res => { if (res.ok) await (await caches.open(CACHE)).put(req.url, res); }).catch(() => checked.delete(url.pathname)));
  }
  e.respondWith(caches.match(req, { cacheName: CACHE }).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
