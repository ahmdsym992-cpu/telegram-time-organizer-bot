# 🌐 Deployment Guide - دليل النشر

هذا الملف يوضح كيفية نشر البوت على منصات مختلفة.

## 🎯 الخيارات المتاحة

### 1. Koyeb (موصى به - مجاني)
- **المميزات:** مجاني، سهل، مستقر، مفيهوش sleep
- **الدليل:** راجع ملف [koyeb-deploy-guide.md](./koyeb-deploy-guide.md)

### 2. Railway
- **المميزات:** سهل جداً، $5 رصيد شهري
- **الدليل:** قريباً

### 3. Render
- **المميزات:** سهل، لكن البوت بينام بعد 15 دقيقة
- **الدليل:** قريباً

### 4. Fly.io
- **المميزات:** Free tier كويس، شوية أصعب
- **الدليل:** قريباً

### 5. Oracle Cloud
- **المميزات:** الأقوى، مجاني للأبد، لكن صعب في الإعداد
- **الدليل:** قريباً

---

## ⚙️ متطلبات عامة لجميع المنصات

### 1. Environment Variables المطلوبة:

```bash
DATABASE_URL=postgresql://user:password@host:port/database
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
GROQ_API_KEY=your_groq_api_key
NODE_ENV=production
PORT=5000
```

### 2. Build & Start Commands:

**Build:**
```bash
npm install && npm run build
```

**Start:**
```bash
npm start
```

### 3. Port:
```
5000
```

---

## 🔗 ربط Telegram Webhook

بعد نشر البوت على أي منصة، يجب ربط الـ webhook:

```
https://api.telegram.org/bot<TOKEN>/setWebhook?url=<YOUR_APP_URL>/webhooks/telegram/action
```

استبدل:
- `<TOKEN>` بـ Telegram Bot Token
- `<YOUR_APP_URL>` برابط البوت المنشور

---

## 📝 ملاحظات مهمة

1. **لا تنسى** إضافة `"start": "mastra serve"` في `package.json`
2. **تأكد** من ضبط جميع Environment Variables
3. **راجع** الـ Logs إذا حدثت مشاكل
4. **استخدم** قاعدة بيانات PostgreSQL (مجانية في معظم المنصات)

---

## 🆘 المساعدة

لأي مشاكل:
1. راجع Logs الخدمة
2. تحقق من Environment Variables
3. تأكد من webhook info: `https://api.telegram.org/bot<TOKEN>/getWebhookInfo`
