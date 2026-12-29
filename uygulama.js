// Telefon belli olunca yalnız burası doldurulur: '905xxxxxxxxx'. Boşken WhatsApp ve telefon hiç görünmez.
const TELEFON = '', EPOSTA = 'info@sauspro.com';

// z: kutunun rengi, y: yazının rengi
const ISLER = [
  { k: 'robot', ad: 'Robot Kol', z: '#f26a2b', y: '#15171a', s: 'Müşteri takımı seçer, robot raftan alıp uzatır.' },
  { k: 'dolap', ad: 'Takım Dolabı', z: '#f7ae05', y: '#17130a', s: 'Çekmece açılır, takım yerinden alınır.' },
  { k: 'seffaf', ad: 'Şeffaf', z: '#dfe5ea', y: '#15171a', s: 'Her takım kendi tüpünde, etiketinde firmanın adı.' },
  { k: 'tezgah', ad: 'Tezgâh', z: '#1f2225', y: '#fff', s: 'Seçilen takım metali ekranda keser.' },
  { k: 'pleyt', ad: 'Pleyt', z: '#cbc7bf', y: '#15171a', s: 'Bütün takımlar tek granit taşın üstünde.' },
  { k: 'dukkan', ad: 'Dükkân', z: '#02566a', y: '#fff', s: 'Türü seç, ölçüyü seç, sepete ekle.' },
  { k: 'talas', ad: 'Talaş', z: '#54457f', y: '#fff', s: 'Sayfa kaydıkça takımlar çeliği keser.' },
  { k: 'teknik', ad: 'Teknik Resim', z: '#1b3fae', y: '#fff', s: 'Dokunulan çizim gerçek takıma döner.' },
  { k: 'biten', ad: 'Biten Parça', z: '#b5dbc7', y: '#15171a', s: 'Parçaya dokunulur, orayı açan takım gelir.' },
  { k: 'katalog', ad: 'Canlı Katalog', z: '#077a4f', y: '#fff', s: 'Katalog açılır, takım sayfadan kalkar.' },
  { k: 'kumpas', ad: 'Kumpas', z: '#a61f2b', y: '#fff', s: 'Kumpas çekilir, o çaptaki takımlar gelir.' },
  { k: 'uyar', ad: 'Uyar', z: '#a9cdf2', y: '#15171a', s: 'Tezgâh seçilir, yalnız uyan takım gelir.' },
  { k: 'yaz', ad: 'Yaz Gelsin', z: '#cdea52', y: '#15171a', s: 'Müşteri işini yazar, site takımı bulur.' },
];
const KAPAK = [['', 'Karışık renk', 'conic-gradient(#ff7a1a 0 20%,#2f7bff 0 40%,#f6b400 0 60%,#d4145a 0 80%,#0c9b6a 0)'], ['#d0202e', 'Kırmızı'], ['#8a1230', 'Bordo'], ['#e0338a', 'Pembe'], ['#7a3fc4', 'Mor'], ['#1d2f7d', 'Lacivert'], ['#1e63d6', 'Mavi'], ['#19a7cf', 'Turkuaz'], ['#0a7d4f', 'Yeşil'], ['#7fb81e', 'Açık yeşil'], ['#f5c400', 'Sarı'], ['#f08c00', 'Turuncu'], ['#4b535c', 'Antrasit']];

const $ = s => document.querySelector(s), kac = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`), sakin = matchMedia('(prefers-reduced-motion:reduce)').matches;
const buyuk = s => s.toLocaleUpperCase('tr-TR');

// Ziyaretçinin adı her tasarımın resminde nereye yazılır (1920x1080 kareye göre):
// [satır başı x,y, satır sonu x,y, harfin yukarı yönü x,y, renk, kalınlık, genişlik, ortala, oyuk rengi]
const YER = {
  robot: [[62, 53, 235, 53, 0, -21, '#15181b', 800, 104], [1711, 571, 1746, 363, -16, -3, '#d9c9c2', 600, 112]],
  dolap: [[134, 81, 520, 81, 0, -34, '#15120b', 800, 74], [1059, 210, 1470, 207, 0, -32, '#1d170c', 800, 74], [1251, 983, 1530, 983, 0, -23, '#15120b', 800, 74]],
  tezgah: [[430, 705, 1610, 912, 225, -205, '#e0481c', 850, 112, 0, '#6d1c07']],
  pleyt: [[92, 63, 250, 63, 0, -20, '#15181b', 850, 112]],
  dukkan: [[494, 489, 648, 492, 0, -17, '#3a2b20', 700, 104, 1], [552, 872, 805, 865, 0, -23, '#33261c', 700, 104, 1], [1407, 910, 1589, 924, 0, -19, '#3a2b20', 700, 104, 1]],
  talas: [[67, 70, 700, 70, 0, -24, '#eef1f4', 750, 104], [150, 800, 1770, 772, 38, -215, 'url(#menevis)', 800, 104, 0, '#07090c']],
  teknik: [[51, 65, 700, 65, 0, -24, '#fff', 600, 94], [1268, 883, 1560, 883, 0, -46, '#fff', 350, 96]],
  biten: [[131, 65, 700, 65, 0, -21, '#10261c', 800, 104], [1081, 657, 1725, 560, 8, -46, '#13271f', 850, 114]],
  katalog: [[50, 58, 400, 58, 0, -24, '#fff', 850, 100], [74, 762, 335, 762, 0, -18, '#fff', 700, 100], [1171, 236, 1685, 378, 13, -34, '#f7f3e6', 850, 106]],
  kumpas: [[1021, 222, 1285, 222, 0, -17, '#dfe2e6', 650, 100]],
  uyar: [[52, 61, 210, 61, 0, -22, '#12203f', 800, 104]],
  yaz: [[82, 63, 420, 63, 0, -21, '#15170f', 850, 104]],
};
const KARE = { pleyt: '0 0 1280 720', uyar: '0 0 1280 720', yaz: '0 0 1280 720', kumpas: '420 0 1500 844', seffaf: '880 130 1520 855' };
const adlar = k => k === 'seffaf' ? '<g data-e="ana"></g>' : YER[k].map(([x, y, x1, y1, ux, uy, r, kal, gen, orta, oyuk]) => {
  const w = Math.hypot(x1 - x, y1 - y), h = Math.hypot(ux, uy), t = (d, f) => `<text${d ? ' x="' + d + '" y="' + d + '"' : ''} fill="${f}" data-w="${w}" data-h="${h}"${orta ? ' data-orta' : ''} style="font-weight:${kal};font-stretch:${gen}%"></text>`;
  return `<g transform="matrix(${(x1 - x) / w} ${(y1 - y) / w} ${-ux / h} ${-uy / h} ${x} ${y})">${oyuk ? t(0, oyuk) + t(5, r) : t(0, r)}</g>`;
}).join('');
// ad uzunsa kutusuna sığana kadar küçülür; .686 Archivo'da büyük harf boyu
function adlariYaz(ad) {
  document.querySelectorAll('.ad text').forEach(t => {
    if (!t.dataset.w) return; const w = +t.dataset.w, h = +t.dataset.h, d = +t.getAttribute('x') || 0;
    t.textContent = ad; t.setAttribute('font-size', h / .686); const n = t.getComputedTextLength(), o = Math.min(1, w / n);
    t.setAttribute('font-size', h / .686 * o); t.setAttribute('transform', `translate(${t.hasAttribute('data-orta') ? (w - n * o) / 2 : 0} ${-(h - h * o) / 2})`);
  });
}

// ---- tasarımlar
$('#kutular').innerHTML = ISLER.map(i => `<li style="--z:${i.z};--y:${i.y}" data-tam="${i.k}"><div class="ekran"><img src="g/${i.k}.webp?v=3" alt="${i.ad} tasarımından bir ekran" loading="lazy" width="1280" height="720"><svg class="ad" viewBox="${KARE[i.k] || '0 0 1920 1080'}" aria-hidden="true">${adlar(i.k)}</svg><video muted loop playsinline preload="none" aria-hidden="true" data-src="v/${i.k}-kisa.mp4"></video></div><div class="sat"><div><h3>${i.ad}</h3><p>${i.s}</p></div><button type="button" class="izle" aria-label="${i.ad} videosunu izle">İzle</button></div></li>`).join('');

// bilgisayarda üstüne gelinen, telefonda ekranın ortasındaki kutu oynar; hepsi birden oynamaz
// ad yazıldıysa resim durur, çünkü videoda ad değişmez
const oyna = (li, ac) => { const v = li.querySelector('video'); if (!ac || $('#ad').value.trim()) { v.pause(); v.classList.remove('ac'); return; } if (!v.src) { v.src = v.dataset.src; v.addEventListener('playing', () => v.classList.add('ac')); } v.play().catch(() => { }); };
if (!sakin) {
  const L = document.querySelectorAll('#kutular li');
  if (matchMedia('(hover:hover)').matches) L.forEach(li => { li.addEventListener('pointerenter', () => oyna(li, true)); li.addEventListener('pointerleave', () => oyna(li, false)); });
  else { const bak = new IntersectionObserver(G => G.forEach(g => oyna(g.target, g.isIntersecting)), { rootMargin: '-49% 0px -49% 0px' }); L.forEach(li => bak.observe(li)); }
}

const D = $('#oynat'), DV = D.querySelector('video');
document.addEventListener('click', e => { const b = e.target.closest('[data-tam]'); if (!b) return; const k = b.dataset.tam; DV.src = `v/${k}${k === 'tanitim' && innerWidth < 900 ? '-kisa' : ''}.mp4`; DV.poster = `g/${k}.webp?v=3`; D.querySelector('b').textContent = b.dataset.ad || ISLER.find(i => i.k === k).ad; D.showModal(); DV.play().catch(() => { }); });
D.addEventListener('close', () => { DV.pause(); DV.removeAttribute('src'); DV.load(); });
D.addEventListener('click', e => { if (e.target === D || e.target.closest('button')) D.close(); });

// ---- açılış: boş etiketlere yazılan ad
const etiket = (E, ad) => E.e.map(([ol, ax, ay, bx, by, , , dx, dy]) => {
  const w = Math.hypot(bx - ax, by - ay), h = Math.hypot(dx - ax, dy - ay), yat = w > h * .72, n = Math.max(5, ad.length);
  const yaz = (x, y, W, H, r = 0) => { const s = Math.min(H, W / (n * .66)); return `<text transform="translate(${x} ${y}) rotate(${r})" text-anchor="middle" dominant-baseline="central" font-size="${s}" letter-spacing="${-s * .02}">${kac(ad)}</text>`; };
  const s1 = Math.min(w * .36, w * .86 / (ol.length * .58));
  return `<g transform="matrix(${(bx - ax) / w} ${(by - ay) / w} ${(dx - ax) / h} ${(dy - ay) / h} ${ax} ${ay})">${yat ? yaz(w / 2, h * .36, w * .84, h * .4) + `<text x="${w / 2}" y="${h * .82}" text-anchor="middle" font-size="${Math.min(h * .24, w * .3)}">${ol}</text>` : `<text x="${w / 2}" y="${s1 * 1.12}" text-anchor="middle" font-size="${s1}" style="font-stretch:80%">${ol}</text>` + yaz(w / 2, s1 * 1.35 + (h - s1 * 1.5) / 2, h - s1 * 1.7, w * .5, -90)}</g>`;
}).join('');
$('#tupler').innerHTML = [['ana', 'yan', 'xMidYMax slice'], ['ana_dik', 'dik', 'xMidYMid slice']].map(([f, c, p]) => { const E = ETIKET[f]; return `<svg class="${c}" viewBox="0 0 ${E.w} ${E.h}" preserveAspectRatio="${p}" role="img" aria-label="Saydam tüplerde duran kesici takımlar. Etiketlerinde yazdığınız firma adı görünür."><image href="g/${f}.webp" data-f="${f}" width="${E.w}" height="${E.h}"/><g data-e="${f}"></g></svg>`; }).join('');

const ADK = $('#ad');
function adYaz() {
  const ham = ADK.value.trim(), ad = buyuk(ham || 'Firmanızın adı');
  document.querySelectorAll('[data-e]').forEach(g => g.innerHTML = etiket(ETIKET[g.dataset.e], ad));
  adlariYaz(ad); document.querySelectorAll('.ekran video').forEach(v => { v.pause(); v.classList.remove('ac'); });
  $('#hitap').textContent = ham || 'Firmanız';
  const konu = encodeURIComponent(ham ? `${ham} için web sitesi` : 'Web sitesi hakkında'), govde = encodeURIComponent(`Merhaba,\n\n${ham ? ham + ' için' : 'Firmamız için'} web sitesi hakkında görüşmek istiyoruz.\n\nBeğendiğimiz tasarım: \nTelefon: `);
  $('#eposta').href = `mailto:${EPOSTA}?subject=${konu}&body=${govde}`;
  if (TELEFON) { $('#wa').hidden = $('#tel').hidden = false; $('#wa').href = `https://wa.me/${TELEFON}?text=${encodeURIComponent(`Merhaba, ${ham ? ham + ' için ' : ''}web sitesi hakkında görüşmek istiyoruz.`)}`; $('#tel').href = `tel:+${TELEFON}`; $('#tel').textContent = '0' + TELEFON.slice(2).replace(/(\d{3})(\d{3})(\d{2})(\d{2})/, '$1 $2 $3 $4'); }
}
ADK.addEventListener('input', adYaz); $('.dene').addEventListener('submit', e => { e.preventDefault(); ADK.blur(); }); adYaz(); document.fonts.ready.then(adYaz);

// ---- kapak rengi: fotoğrafın yalnız renkli kısmını çevirir
const yukle = s => new Promise((ok, no) => { const i = new Image; i.onload = () => ok(i); i.onerror = no; i.src = s; }), depo = {};
async function boya(src, h, y0 = .6, y1 = .66) {
  const i = await yukle(src), c = document.createElement('canvas'); c.width = i.width; c.height = i.height;
  const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0);
  const d = g.getImageData(0, 0, c.width, c.height), p = d.data, t = [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16) / 255), mx = Math.max(...t), mn = Math.min(...t), doy = (mx - mn) / mx, K = t.map(x => (mx - x) / (mx - mn));
  for (let y = Math.floor(y0 * c.height); y < c.height; y++) { const u = Math.min(1, (y / c.height - y0) / (y1 - y0)); for (let x = 0, n = y * c.width * 4; x < c.width; x++, n += 4) { const a = Math.max(p[n], p[n + 1], p[n + 2]), C = a - Math.min(p[n], p[n + 1], p[n + 2]); if (C < 6) continue; const L = a * (1 - (1 - mx) * Math.min(1, C / a * 1.3)), C2 = L * C / a * Math.min(1, doy * 1.15); for (let k = 0; k < 3; k++) p[n + k] += (L - C2 * K[k] - p[n + k]) * u; } }
  g.putImageData(d, 0, 0); return new Promise(ok => c.toBlob(b => ok(URL.createObjectURL(b)), 'image/webp', .9));
}
$('.dene fieldset').insertAdjacentHTML('beforeend', KAPAK.map(([h, ad, r], n) => `<label style="--r:${r || h}" title="${ad}"><input type="radio" name="kapak" value="${h}" aria-label="${ad}"${n ? '' : ' checked'}></label>`).join(''));
let sira = 0;
$('.dene fieldset').addEventListener('change', async e => {
  const h = e.target.value, no = ++sira;
  for (const im of document.querySelectorAll('[data-f]')) { if (getComputedStyle(im.ownerSVGElement).display === 'none') continue; const f = im.dataset.f, u = h ? depo[f + h] ??= await boya(`g/${f}.webp`, h) : `g/${f}.webp`; if (no === sira) im.setAttribute('href', u); }
});
