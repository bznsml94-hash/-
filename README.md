# عيادة طب وجراحة العظام والمفاصل — الدكتور بوهنتالة شوقي (بريكة)

Dr. Bouhentala Chaouki — Cabinet d'Orthopédie et Traumatologie.
صفحة واحدة ثابتة (HTML/CSS/JS) بدون بناء أو تبعيات، بالعربية (افتراضي) والفرنسية (`?lang=fr`).
مبنية كنسخة مستقلة من الديمو `dental-clinic` — الديمو الأصلي لم يُعدَّل.

## الأقسام
1. **Hero** — صورة مبنى العيادة (`images/clinic-building.webp`) + شرائح مختصرة (الكتف، القدم، الجبائر).
2. **الطبيب** (`#doctors`) — بطاقة الدكتور + صورة غرفة الفحص.
3. **الخدمات** (`#services`) — 5 بطاقات، كل واحدة بصورة وأيقونة، وتفتح واتساب.
4. **الأسئلة الشائعة** (`#faq`) · **في سطور** (أرقام حقيقية: الأيام والساعات) · **آراء المرضى** (`#testimonials` — نصوص مؤقتة).
5. **الموقع** (`#location`) — خريطة تفاعلية على N28 بريكة (99JJ+3P)، ساعات العمل، زر خرائط Google.

## أين أعدّل ماذا؟ (كله داخل `index.html`)
| ما تريد تعديله | أين |
|---|---|
| رقم الهاتف / واتساب | `const CLINIC` → `whatsapp`, `phoneDisplay` (ابحث عن `▶ PHONE`) |
| رسالة واتساب التلقائية | `CLINIC.waMessage` (ابحث عن `▶ WHATSAPP MESSAGE`) |
| ساعات العمل | `CLINIC.hours` + النصوص في `footer.hours` و `location.hours` باللغتين |
| صور وأيقونات الخدمات | `MEDIA.services` (ابحث عن `▶ SERVICES`) + نصوصها في `services.items` باللغتين |
| آراء المرضى | `testimonials.items` — ضع مراجعات حقيقية بموافقة أصحابها |
| روابط السوشيال | `CLINIC.social` (فارغة حالياً) |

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

> ⚠️ صور الخدمات والشرائح (عدا `highlight-splint.webp`) نسخ معاينة عليها علامات iStock / Shutterstock / Dreamstime المائية.
> قبل النشر للعميل: اشترِ الترخيص واستبدلها بالنسخة النظيفة **بنفس اسم الملف**، أو ضع صوراً مجانية/خاصة بالعيادة.

## التشغيل محلياً
```powershell
python -m http.server 5620
```
ثم افتح http://localhost:5620 (أو `?lang=fr`).
