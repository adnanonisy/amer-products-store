import { products, photo, href, money, optionLabel, tr, CONTACT, type Lang } from '../lib/shop';

const lang = document.body.dataset.lang as Lang;
const t = tr(lang);
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s);
const $$ = <T extends HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
const read = (k: string) => { try { const v = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } };
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked: lasts for this page only */ } };

type Item = { slug: string; opt?: number; qty: number };
let cart: Item[] = read('amer-cart');
let saved: string[] = read('amer-saved');

const detail = (i: Item) => {
  const p = products.find((x) => x.slug === i.slug);
  if (!p) return null;
  const o = p.options.find((x: { id: number }) => x.id === i.opt);
  if (p.options.length && !o) return null;
  return { p, option: o ? optionLabel(o.label, lang) : '', price: o ? o.price : p.price };
};
cart = cart.filter((i) => i?.qty > 0 && detail(i));
const total = () => cart.reduce((n, i) => n + detail(i)!.price * i.qty, 0);

function drawCart() {
  const count = cart.reduce((n, i) => n + i.qty, 0);
  $$('[data-count]').forEach((e) => { e.textContent = String(count); e.hidden = !count; });
  $$('[data-total]').forEach((e) => (e.textContent = money(total(), lang)));
  $$('[data-full]').forEach((e) => (e.hidden = !cart.length));
  const html = cart.length ? cart.map((i, n) => {
    const { p, option, price } = detail(i)!; const url = href(lang, `product/${p.slug}/`);
    return `<div class="line"><a href="${url}" tabindex="-1" aria-hidden="true"><img class="pack" src="${photo(p.photos[0].name, 480)}" alt=""></a>
      <div><h3><a href="${url}">${p[lang]}</a></h3>${option ? `<small>${option}</small>` : ''}
      <div class="line__row"><div class="qty"><button type="button" data-step="-1" data-n="${n}" aria-label="${t('أقل', 'Less')}">−</button><span>${i.qty}</span><button type="button" data-step="1" data-n="${n}" aria-label="${t('أكثر', 'More')}">+</button></div><b>${money(price * i.qty, lang)}</b></div>
      <button class="line__x" type="button" data-drop="${n}">${t('حذف', 'Remove')}</button></div></div>`;
  }).join('') : `<div class="empty"><p>${t('سلتك فاضية.', 'Your cart is empty.')}</p><a class="btn" href="${href(lang, 'shop/')}">${t('شوف المنتجات', 'See the products')}</a></div>`;
  $$('[data-lines]').forEach((e) => (e.innerHTML = html));
}
const commit = () => { write('amer-cart', cart); drawCart(); };
function add(slug: string, opt?: number, qty = 1) {
  const same = cart.find((i) => i.slug === slug && i.opt === opt);
  if (same) same.qty = Math.min(99, same.qty + qty); else cart.push({ slug, opt, qty });
  commit(); open('cart');
}

function drawSaved() {
  $$('[data-heart]').forEach((b) => b.setAttribute('aria-pressed', String(saved.includes(b.dataset.heart!))));
  $$('[data-save]').forEach((b) => (b.textContent = saved.includes(b.dataset.save!) ? t('محفوظ بالمفضلة', 'Saved') : t('احفظه بالمفضلة', 'Save for later')));
  const list = $('[data-saved]');
  if (list) {
    [...list.children].forEach((c) => ((c as HTMLElement).hidden = !saved.includes(c.querySelector<HTMLElement>('[data-heart]')!.dataset.heart!)));
    $('[data-none]')!.hidden = saved.length > 0;
  }
}

function open(name: string) {
  $$<HTMLDialogElement>('dialog[open]').forEach((d) => d.close());
  $<HTMLDialogElement>(`[data-dialog="${name}"]`)?.showModal();
  if (name === 'find') find('');
}
// Arabic spelling varies: treat the alef forms, ta marbuta and ya as the same letter.
const plain = (s: string) => s.toLowerCase().replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
function find(q: string) {
  const words = plain(q).split(/\s+/).filter(Boolean);
  const hits = products.filter((p) => words.every((w) => plain(`${p.ar} ${p.en} ${p.line.join(' ')}`).includes(w))).slice(0, 12);
  $('[data-found]')!.innerHTML = hits.map((p) => `<a href="${href(lang, `product/${p.slug}/`)}"><img src="${photo(p.photos[0].name, 480)}" alt=""><span>${p[lang]}<small>${money(p.price, lang)}</small></span></a>`).join('')
    || `<p>${t('ما لقينا منتج بهالاسم. جرّب كلمة أقصر.', 'No product by that name. Try a shorter word.')}</p>`;
}

document.addEventListener('click', (e) => {
  const el = e.target as HTMLElement;
  if (el instanceof HTMLDialogElement) return el.close();
  const b = el.closest<HTMLElement>('[data-open],[data-close],[data-add],[data-step],[data-drop],[data-heart],[data-save],[data-thumb],[data-q]');
  if (!b) return;
  const d = b.dataset;
  if (d.open) open(d.open);
  else if ('close' in d) b.closest('dialog')?.close();
  else if (d.add) add(d.add);
  else if (d.step) { const i = cart[+d.n!]; i.qty = Math.min(99, i.qty + +d.step); if (i.qty < 1) cart.splice(+d.n!, 1); commit(); }
  else if (d.drop) { cart.splice(+d.drop, 1); commit(); }
  else if (d.heart || d.save) { const s = (d.heart || d.save)!; saved = saved.includes(s) ? saved.filter((x) => x !== s) : [...saved, s]; write('amer-saved', saved); drawSaved(); }
  else if (d.thumb) show(b);
  else if (d.q) { const o = $('[data-qty]')!; o.textContent = String(Math.min(99, Math.max(1, +o.textContent! + +d.q))); }
});
$('[data-find]')?.addEventListener('input', (e) => find((e.target as HTMLInputElement).value));

// Product page
function show(b: HTMLElement) {
  const img = $<HTMLImageElement>('[data-stage]')!;
  img.src = photo(b.dataset.thumb!, 1200); img.classList.toggle('pack', b.dataset.pack === '1');
  $$('[data-thumb]').forEach((x) => x.setAttribute('aria-current', String(x === b)));
}
const buy = $<HTMLFormElement>('[data-buy]');
buy?.addEventListener('change', () => { const r = buy.querySelector<HTMLInputElement>('input:checked'); if (r) $('[data-price]')!.textContent = money(+r.dataset.cost!, lang); });
buy?.addEventListener('submit', (e) => { e.preventDefault(); const r = buy.querySelector<HTMLInputElement>('input:checked'); add(buy.dataset.buy!, r ? +r.value : undefined, +$('[data-qty]')!.textContent!); });

// Shop sorting
$<HTMLSelectElement>('[data-sort]')?.addEventListener('change', (e) => {
  const list = $('[data-list]')!, how = (e.target as HTMLSelectElement).value;
  const items = [...list.children] as HTMLElement[];
  items.forEach((x, n) => (x.dataset.i ??= String(n)));
  items.sort((a, b) => how === 'low' ? +a.dataset.price! - +b.dataset.price! : how === 'high' ? +b.dataset.price! - +a.dataset.price! : how === 'name' ? a.dataset.name!.localeCompare(b.dataset.name!, lang) : +a.dataset.i! - +b.dataset.i!);
  list.append(...items);
});

const whatsapp = (text: string) => window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');

// Checkout: the order goes out as a WhatsApp message the customer sends.
const form = $<HTMLFormElement>('[data-checkout]');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(form); const v = (k: string) => String(f.get(k) ?? '').trim();
  const bad: Record<string, string> = {};
  if (v('name').length < 2) bad.name = t('اكتب اسمك.', 'Enter your name.');
  if (!/^(\+?962|0)?7[789]\d{7}$/.test(v('phone').replace(/[\s-]/g, ''))) bad.phone = t('اكتب رقم أردني، مثل 0791234567.', 'Enter a Jordanian number, like 0791234567.');
  if (v('address').length < 4) bad.address = t('اكتب المنطقة والشارع.', 'Enter your area and street.');
  for (const k of ['name', 'phone', 'address']) {
    (form.elements.namedItem(k) as HTMLElement).setAttribute('aria-invalid', String(!!bad[k]));
    form.querySelector(`#e-${k}`)!.textContent = bad[k] ?? '';
  }
  const first = Object.keys(bad)[0];
  if (first) return (form.elements.namedItem(first) as HTMLElement).focus();
  const lines = cart.map((i) => { const { p, option, price } = detail(i)!; return `${i.qty} × ${p[lang]}${option ? ` (${option})` : ''}: ${money(price * i.qty, lang)}`; });
  const msg = [t('مرحبا، بدي أطلب:', 'Hello, I would like to order:'), ...lines, `${t('المجموع', 'Subtotal')}: ${money(total(), lang)}`, '',
    `${t('الاسم', 'Name')}: ${v('name')}`, `${t('الموبايل', 'Mobile')}: ${v('phone')}`, `${t('العنوان', 'Address')}: ${v('city')}، ${v('address')}`, `${t('الدفع', 'Payment')}: ${v('pay')}`, v('notes') && `${t('ملاحظات', 'Notes')}: ${v('notes')}`].filter((x) => x !== false).join('\n').trim();
  write('amer-orders', [{ at: Date.now(), items: cart.map((i) => ({ ...i })) }, ...read('amer-orders')].slice(0, 20));
  whatsapp(msg);
});
$<HTMLFormElement>('[data-join]')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const who = String(new FormData(e.target as HTMLFormElement).get('who')).trim();
  whatsapp(t(`مرحبا، أنا ${who}. بدي توصلني المنتجات الجديدة والعروض.`, `Hello, I am ${who}. Please send me new products and offers.`));
});

// Account: delivery details kept in this browser and filled in at checkout.
const me = read('amer-me')[0] as Record<string, string> | undefined;
const account = $<HTMLFormElement>('[data-account]');
for (const f of [account, form]) if (f && me) for (const k of ['name', 'phone', 'city', 'address']) {
  const el = f.elements.namedItem(k) as HTMLInputElement | null;
  // The city is stored by its position so it carries over between languages.
  if (el instanceof HTMLSelectElement) el.selectedIndex = +me[k] || 0; else if (el) el.value = me[k] ?? '';
}
account?.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(account);
  write('amer-me', [{ name: f.get('name'), phone: f.get('phone'), address: f.get('address'), city: String((account.elements.namedItem('city') as HTMLSelectElement).selectedIndex) }]);
  $('[data-kept]')!.textContent = t('انحفظت. بتلاقيها معبّاية لما تطلب.', 'Saved. They will be filled in when you order.');
});
$('[data-forget]')?.addEventListener('click', () => {
  ['amer-me', 'amer-orders'].forEach((k) => { try { localStorage.removeItem(k); } catch { /* nothing stored */ } });
  account!.reset(); $('[data-kept]')!.textContent = t('انمسحت من هالجهاز.', 'Removed from this device.');
});

// Orders prepared on this device
const past = $('[data-orders]');
if (past) {
  const orders = (read('amer-orders') as { at: number; items: Item[] }[]).map((o) => ({ at: o.at, items: o.items.filter(detail) })).filter((o) => o.items.length);
  $('[data-none]')!.hidden = orders.length > 0;
  past.innerHTML = orders.map((o, n) => `<li><h2>${new Date(o.at).toLocaleDateString(lang === 'en' ? 'en-GB' : 'ar-JO-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' })}</h2>
    <ul>${o.items.map((i) => { const d = detail(i)!; return `<li>${i.qty} × ${d.p[lang]}${d.option ? ` (${d.option})` : ''}</li>`; }).join('')}</ul>
    <button class="btn plain" type="button" data-again="${n}">${t('اطلبه مرة ثانية', 'Order again')}</button></li>`).join('');
  past.addEventListener('click', (e) => {
    const n = (e.target as HTMLElement).closest<HTMLElement>('[data-again]')?.dataset.again;
    if (n) { orders[+n].items.forEach((i) => add(i.slug, i.opt, i.qty)); }
  });
}

drawCart(); drawSaved();
