import { PRODUCTS, CATS, OPTIONS, BEST } from '../data/products.mjs';
import catalog from '../data/catalog.json';

export type Lang = 'ar' | 'en';
export type Photo = { name: string; pack: boolean; w: number; h: number };
const live = catalog as unknown as Record<string, { price: number; max: number | null; was: number; stock: boolean; options: { id: number; label: string; price: number; stock: boolean }[]; photos: Photo[] }>;

export const CONTACT = {
  phone: '0797706048', whatsapp: '962797706048', email: 'info@amerproducts.com',
  instagram: 'https://www.instagram.com/eng.amerproducts', facebook: 'https://www.facebook.com/engamerproducts.official/',
};

export const products = (PRODUCTS as any[]).filter((p) => live[p.id]).map((p) => ({ ...p, ...live[p.id] }));
export type Product = (typeof products)[number];
export const cats = CATS;
export const best = BEST.map((s) => products.find((p) => p.slug === s)!);

export const langs = () => [{ params: { lang: undefined }, props: { lang: 'ar' as Lang } }, { params: { lang: 'en' }, props: { lang: 'en' as Lang } }];
export const tr = (lang: Lang) => (ar: string, en: string) => (lang === 'en' ? en : ar);
export const pick = (pair: [string, string] | null | undefined, lang: Lang) => pair?.[lang === 'en' ? 1 : 0] ?? '';
export const optionLabel = (label: string, lang: Lang) => (lang === 'en' ? (OPTIONS as Record<string, string>)[label] ?? label : label);

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const asset = (path: string) => `${base}/${path}`;
export const href = (lang: Lang, path = '') => `${base}/${lang === 'en' ? 'en/' : ''}${path}`;
export const photo = (name: string, size: 480 | 1200) => asset(`photos/${name}-${size}.webp`);

export const money = (n: number, lang: Lang) => (lang === 'en' ? `JOD ${n.toFixed(2)}` : `${n.toFixed(2)} د.أ`);
export const range = (p: Product, lang: Lang) =>
  p.max && p.max !== p.price ? (lang === 'en' ? `JOD ${p.price.toFixed(2)} to ${p.max.toFixed(2)}` : `${p.price.toFixed(2)} إلى ${p.max.toFixed(2)} د.أ`) : money(p.price, lang);

export const cities = [['عمّان', 'Amman'], ['الزرقاء', 'Zarqa'], ['إربد', 'Irbid'], ['البلقاء', 'Balqa'], ['مادبا', 'Madaba'], ['المفرق', 'Mafraq'], ['جرش', 'Jerash'], ['عجلون', 'Ajloun'], ['الكرك', 'Karak'], ['الطفيلة', 'Tafilah'], ['معان', "Ma'an"], ['العقبة', 'Aqaba']];
