/*
  تنظیمات صفحه‌ی لینک‌ها — فقط همین فایل را ویرایش کنید.

  هر دکمه یک خط است که داخل { } نوشته می‌شود و در آخرش ویرگول دارد.
  ترتیب دکمه‌ها همان ترتیب خط‌هاست.

  برای فعال کردن یک نمونه‌ی آماده: علامت // اول خطش را پاک کنید و به جای
  USERNAME یا شماره، مقدار واقعی را بنویسید.
  برای حذف یک دکمه: کل خطش را پاک کنید، یا اول خط // بگذارید.

  مهم: فقط متن داخل نقل‌قول‌های ' ' را عوض کنید و خود نقل‌قول‌ها را دست نزنید.
  اگر موقع تایپ گوشی نقل‌قول را به “ ” تبدیل کرد، دوباره ' معمولی بگذارید.

  style:  'solid' = دکمه‌ی پر (کرم)     'outline' = دکمه‌ی توخالی
  icon:   cart, instagram, message, telegram, whatsapp, phone, map, globe, link
*/
window.PAGE = {
  // آدرس سیستم مشتریان (از Apps Script، با /exec تمام می‌شود). تا خالی است نظرات و ذخیرهٔ مشتری خاموش است.
  crmUrl: '',
  // کد سایت شما در GoatCounter (آمار بازدید)
  goatcounter: 'cookieshop',
  // برای هر محصول: category = دسته‌بندی، badge = برچسب (مثلاً 'جدید' یا 'پرفروش')
  // رنگ‌ها: background = پس‌زمینه، main = لوگو و دکمه‌ها، secondary = متن‌های کم‌رنگ.
  // رنگ‌ها را به صورت کد ' #RRGGBB ' بنویسید. چند ترکیب آماده پایین‌تر هست.
  colors: { background: '#58270F', main: '#FDF5E1', secondary: '#C9A36B' },
  // ترکیب‌های آماده: خط colors بالا را با یکی از این‌ها عوض کنید.
  // قهوه‌ای (فعلی):  colors: { background: '#58270F', main: '#FDF5E1', secondary: '#C9A36B' },
  // کرم و قهوه‌ای:   colors: { background: '#FDF5E1', main: '#58270F', secondary: '#8A5A3A' },
  // شکلاتی تیره:     colors: { background: '#2B2A28', main: '#F2A43A', secondary: '#C9A36B' },
  // صورتی:           colors: { background: '#F6C9D2', main: '#5A1F2E', secondary: '#8A4A5A' },
  // سبز:             colors: { background: '#1F3B2D', main: '#F3EBD3', secondary: '#B8C7A5' },
  // کاتالوگ: هر محصول یک خط. desc = مشخصات.
  // برای چرخش ۳۶۰ درجه: frames: ['mini-1.jpg','mini-2.jpg', ...] (عکس‌ها به ترتیب دور محصول)
  catalog: {
    title: 'محصولات',
    products: [
      { id: 'donut', category: 'دونات', name: 'دونات شکلاتی', weight: '۱۰۰ گرم', img: 'p-donut.jpg' },
      { id: 'tiramisu', category: 'دسر', name: 'تیرامیسو', weight: '۱۰۰ گرم', img: 'p-tiramisu.jpg' },
      { id: 'mini', category: 'کوکی', name: 'مینی کوکی میکس', weight: '۱۴۰ گرم', img: 'p-mini.jpg' },
      { id: 'diet', category: 'کوکی', name: 'کوکی رژیمی', weight: '۱۴۰ گرم', desc: 'بدون شکر افزوده · جو دوسر و شکلات تلخ · شیرین‌شده با شیره خرما', img: 'p-healthy.jpg' }
    ]
  },
  tagline: 'کوکی و کیک تازه، هر روز پخت خودمون',
  footer: 'مشهد',
  links: [
    { label: 'محصولات', note: 'کاتالوگ و مشخصات', url: '#shop', icon: 'link', style: 'solid' },
    { label: 'صفحه‌ی اینستاگرام', note: '@cookie_shop_nazli', url: 'https://instagram.com/cookie_shop_nazli', icon: 'instagram', style: 'outline' },
    { label: 'ارتباط با ما', note: 'پیام در دایرکت اینستاگرام', url: 'https://ig.me/m/cookie_shop_nazli', icon: 'message', style: 'outline' },

    { label: 'تماس تلفنی', note: '', url: 'tel:+989306029718', icon: 'phone', style: 'outline' },
    { label: 'مسیریابی تا مغازه', note: ' باز کردن در نشان', url: 'https://nshn.ir/30Sb1BcI5JjJ93', icon: 'map', style: 'outline' },

    // ---- نمونه‌های آماده: علامت // را بردارید و مقدار را عوض کنید ----
    // { label: 'محصولات و منو', note: 'قیمت‌ها و طعم‌ها', url: 'https://example.com', icon: 'link', style: 'outline' },
    // { label: 'تلگرام', note: '@USERNAME', url: 'https://t.me/USERNAME', icon: 'telegram', style: 'outline' },
    // { label: 'واتساپ', note: '0930XXXXXXX', url: 'https://wa.me/98930XXXXXXX', icon: 'whatsapp', style: 'outline' },
    // { label: 'سفارش جعبه کادویی', note: 'در دایرکت', url: 'https://ig.me/m/cookie_shop_nazli', icon: 'link', style: 'outline' },
  ]
};
