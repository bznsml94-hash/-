# عيادة طب وجراحة العظام والمفاصل — الدكتور بوهنتالة شوقي (بريكة)

Dr. Bouhentala Chaouki — Cabinet d'Orthopédie et Traumatologie.
صفحة واحدة ثابتة (HTML/CSS/JS) بدون بناء، بالعربية (افتراضي) والفرنسية (`?lang=fr`).
مبنية كنسخة مستقلة من الديمو `dental-clinic` — الديمو الأصلي لم يُعدَّل.

## الأقسام
1. **Hero** — صورة مبنى العيادة (`images/clinic-building.webp`) + شرائح مختصرة (الكتف، القدم، الجبائر).
2. **الطبيب** (`#doctors`) — بطاقة الدكتور + صورة غرفة الفحص.
3. **الخدمات** (`#services`) — 5 بطاقات، كل واحدة بصورة وأيقونة، وتفتح واتساب.
4. **الأسئلة الشائعة** (`#faq`) · **في سطور** (أرقام حقيقية: الأيام والساعات وتقييم Google) · **آراء المرضى** (`#testimonials` — لقطات مراجعات Google في `images/reviews/`).
5. **الموقع** (`#location`) — خريطة تفاعلية على N28 بريكة (99JJ+3P)، ساعات العمل، زر خرائط Google.

## أين أعدّل ماذا؟ (الإعدادات والنصوص داخل `js/main.js`)
| ما تريد تعديله | أين |
|---|---|
| رقم الهاتف / واتساب | `const CLINIC` → `whatsapp`, `phoneDisplay` (ابحث عن `▶ PHONE`) |
| رسالة واتساب التلقائية | `CLINIC.waMessage` (ابحث عن `▶ WHATSAPP MESSAGE`) |
| ساعات العمل | `CLINIC.hours` + النصوص في `footer.hours` و `location.hours` باللغتين |
| صور وأيقونات الخدمات | `MEDIA.services` (ابحث عن `▶ SERVICES`) + نصوصها في `services.items` باللغتين |
| آراء المرضى | `MEDIA.reviews` + `testimonials.items` |
| تقييم Google | `CLINIC.rating` |
| روابط السوشيال | `CLINIC.social` (فارغة حالياً — القسم مخفي تلقائياً) |
| روابط سياسة الخصوصية/الشروط | `CLINIC.legal` (فارغة حالياً — تظهر فقط عند إضافة صفحات حقيقية) |

## الملفات
| الملف | المحتوى |
|---|---|
| `index.html` | البنية والتصميم (CSS) + سياسة أمان المحتوى (CSP) |
| `js/boot.js` | اختيار اللغة قبل أول رسم |
| `js/main.js` | الإعدادات (`CLINIC`، `MEDIA`) والنصوص باللغتين والمحرك |
| `vercel.json` | رؤوس الحماية (CSP، HSTS، X-Frame-Options…) عند النشر على Vercel |

## الأمان
- لا توجد سكربتات مضمّنة سوى `importmap` (مسموح ببصمة sha256 في CSP). **إذا عدّلته** حدّث البصمة في `index.html` و`vercel.json`.
- Leaflet وLenis مثبتان بإصدار محدد وبصمة تحقق (`integrity`).
- إذا أضفت مصدراً خارجياً جديداً (صور، خطوط، سكربت) أضف نطاقه إلى CSP في الملفين.

## الصور (`images/`)
| الملف | الاستخدام |
|---|---|
| `clinic-building.webp` | صورة الهيرو (تحميل فوري) |
| `clinic-treatment-room.webp` | قسم الطبيب + بطاقة الهيرو الصغيرة |
| `service-spine.webp` | العمود الفقري والظهر والرقبة |
| `service-joints.webp` | خشونة وآلام المفاصل |
| `service-fractures.webp` | الكسور والجبائر |
| `service-sports.webp` | إصابات الرياضيين والأربطة والأوتار |
| `service-xray-rehab.webp` | الكشف وقراءة الأشعة والتأهيل |
| `highlight-shoulder.webp`, `highlight-foot.webp`, `highlight-splint.webp` | شرائح الهيرو |

> ✅ استُبدلت بنسخ نظيفة عالية الجودة: `service-spine`, `service-joints`, `service-fractures`, `service-xray-rehab`, `highlight-shoulder`, `highlight-splint`.
> ⚠️ ما زالت نسخ معاينة عليها علامات مائية: `service-sports.webp` و `highlight-foot.webp` — استبدلهما **بنفس اسم الملف** قبل النشر للعميل.

## التشغيل محلياً
```powershell
python -m http.server 5620
```
ثم افتح http://localhost:5620 (أو `?lang=fr`).
