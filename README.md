# متجر منتجات المهندس عامر

موقع عربي وإنجليزي لـ 41 منتج. الطلب بينبعت رسالة جاهزة على واتساب، وما في قاعدة بيانات ولا بيانات زباين.

```
npm install
npm run dev      # http://localhost:4330
npm run build    # الموقع الجاهز بمجلد dist
npm run sync     # يسحب الأسعار والتوفر والصور من amerproducts.com
```

- أسماء المنتجات والمكوّنات: `src/data/products.mjs`
- الأسعار والصور: `src/data/catalog.json` (بيتحدّث من `sync`، لا تعدّله بإيدك)
- رقم الواتساب والروابط: `src/lib/shop.ts`
- الموقع عليه `noindex` لأنه نسخة عرض. شيله من `src/layouts/Base.astro` قبل الإطلاق.
