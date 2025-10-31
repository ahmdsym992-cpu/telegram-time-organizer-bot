# 🚀 دليل النشر على Koyeb

هذا الدليل يشرح كيفية نشر بوت تنظيم الوقت على منصة Koyeb المجانية.

## 📋 المتطلبات الأساسية

1. **حساب على Koyeb** - [سجل هنا](https://www.koyeb.com)
2. **حساب على GitHub** - لرفع الكود
3. **Telegram Bot Token** - احصل عليه من [@BotFather](https://t.me/BotFather)
4. **Groq API Key** - احصل عليه من [console.groq.com](https://console.groq.com)

---

## 🔧 الخطوة 1: تحضير الكود

### 1.1 إضافة Start Script

**مهم:** يجب إضافة script للتشغيل في `package.json`:

افتح ملف `package.json` وأضف في قسم `"scripts"`:

```json
"start": "mastra serve"
```

يجب أن يصبح قسم scripts كالتالي:

```json
"scripts": {
  "test": "echo \"Error: no test specified\" && exit 1",
  "dev": "mastra dev",
  "build": "mastra build",
  "start": "mastra serve",
  "db:push": "drizzle-kit push",
  "check": "tsc",
  "check:format": "prettier --check '**/*.ts'",
  "format": "prettier --write '**/*.ts'"
}
```

### 1.2 تحميل الكود من Replit

في Replit:
1. اضغط على الـ 3 نقط في القائمة الجانبية
2. اختر **"Download as zip"**
3. فك الضغط على جهازك

---

## 📦 الخطوة 2: رفع الكود على GitHub

### 2.1 إنشاء Repository جديد

1. روح على [github.com](https://github.com)
2. اضغط **"New repository"**
3. اسم الـ Repository: `telegram-time-organizer-bot`
4. اختر **Public** أو **Private**
5. اضغط **"Create repository"**

### 2.2 رفع الكود

**طريقة 1: عبر GitHub Desktop (الأسهل)**
1. حمّل [GitHub Desktop](https://desktop.github.com)
2. اختر "Add Existing Repository"
3. حدد مجلد المشروع
4. اضغط "Publish repository"

**طريقة 2: عبر الأوامر (للمحترفين)**
```bash
cd path/to/your/project
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/telegram-time-organizer-bot.git
git push -u origin main
```

---

## 🗄️ الخطوة 3: إنشاء قاعدة بيانات PostgreSQL

### في Koyeb:

1. اضغط **"Create Service"**
2. اختر **"Database"**
3. اختر **"PostgreSQL"**
4. **الإعدادات:**
   - Name: `timeorganizer-db`
   - Plan: اختر **Free** (مجاني)
   - Region: اختر أقرب منطقة ليك
5. اضغط **"Create Database"**

### احفظ معلومات الاتصال:

بعد إنشاء قاعدة البيانات، ستحصل على:
- **DATABASE_URL** (انسخها كاملة)

---

## 🚀 الخطوة 4: نشر البوت على Koyeb

### 4.1 إنشاء Web Service جديد

1. في Koyeb Dashboard، اضغط **"Create Web Service"**
2. اختر **"GitHub"** كمصدر
3. اربط حساب GitHub الخاص بك (لو أول مرة)
4. اختر الـ Repository: `telegram-time-organizer-bot`
5. اختار الـ Branch: `main`

### 4.2 ضبط إعدادات البناء (Build Settings)

في صفحة الإعدادات:

**Builder:**
- اختر: **Buildpack**

**Build Command:**
```bash
npm install && npm run build
```

**Start Command:**
```bash
npm start
```

**Port:**
```
5000
```

### 4.3 إضافة Environment Variables

اضغط على **"Environment variables"** وأضف التالي:

| المتغير | القيمة | الوصف |
|---------|--------|-------|
| `DATABASE_URL` | (القيمة من الخطوة 3) | رابط قاعدة البيانات |
| `TELEGRAM_BOT_TOKEN` | (من @BotFather) | توكن البوت |
| `GROQ_API_KEY` | (من console.groq.com) | مفتاح Groq |
| `NODE_ENV` | `production` | بيئة التشغيل |
| `PORT` | `5000` | منفذ الخادم |

**ملاحظة:** لا تضع مسافات أو علامات تنصيص إضافية حول القيم!

### 4.4 اختيار الخطة (Instance Type)

- اختر: **Free** (مجاني)
- Region: اختر أقرب منطقة

### 4.5 تسمية الخدمة

- Service name: `timeorganizer-bot`

### 4.6 النشر

اضغط **"Deploy"** 🚀

سيبدأ Koyeb في:
1. سحب الكود من GitHub
2. تثبيت الحزم (`npm install`)
3. بناء المشروع (`npm run build`)
4. تشغيل البوت (`npm start`)

**انتظر 2-5 دقائق** حتى يكتمل النشر.

---

## 🔗 الخطوة 5: ربط Webhook مع Telegram

بعد نجاح النشر، ستحصل على رابط البوت مثل:
```
https://timeorganizer-bot-your-app.koyeb.app
```

### 5.1 تفعيل الـ Webhook

افتح المتصفح وادخل على الرابط التالي (استبدل المتغيرات):

```
https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/setWebhook?url=<YOUR_KOYEB_URL>/webhooks/telegram/action
```

**مثال:**
```
https://api.telegram.org/bot123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11/setWebhook?url=https://timeorganizer-bot-your-app.koyeb.app/webhooks/telegram/action
```

**يجب أن ترى رسالة:**
```json
{"ok":true,"result":true,"description":"Webhook was set"}
```

### 5.2 التحقق من الـ Webhook

للتأكد من أن الـ webhook شغال:

```
https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/getWebhookInfo
```

يجب أن ترى:
```json
{
  "ok": true,
  "result": {
    "url": "https://timeorganizer-bot-your-app.koyeb.app/webhooks/telegram/action",
    "has_custom_certificate": false,
    "pending_update_count": 0
  }
}
```

---

## ✅ الخطوة 6: اختبار البوت

1. روح على Telegram
2. افتح البوت الخاص بك
3. ابعتله رسالة: `مرحبا`
4. البوت يجب أن يرد عليك! 🎉

---

## 🔍 استكشاف الأخطاء (Troubleshooting)

### البوت مش بيرد؟

**1. تحقق من الـ Logs في Koyeb:**
- افتح Service في Koyeb
- اضغط على تبويب **"Logs"**
- شوف الأخطاء

**2. تحقق من Environment Variables:**
- تأكد إن كل المتغيرات موجودة وصحيحة
- لا توجد مسافات إضافية

**3. تحقق من الـ Webhook:**
- استخدم `getWebhookInfo` للتأكد
- تأكد إن الـ URL صحيح

**4. تحقق من قاعدة البيانات:**
- تأكد إن `DATABASE_URL` صحيح
- تأكد إن قاعدة البيانات شغالة في Koyeb

### خطأ "Application failed to respond"؟

- تأكد إن `PORT=5000` في Environment Variables
- تأكد إن Start Command هو `npm start`
- راجع الـ Logs

### البوت بيشتغل بطيء؟

- ده طبيعي في Free Plan
- البوت ممكن ينام بعد فترة من عدم الاستخدام
- لما حد يبعتله رسالة، بيصحى تاني (ممكن ياخد 5-10 ثواني)

---

## 💡 نصائح مهمة

### 1. تحديث البوت
لما تعدّل الكود:
1. ارفع التغييرات على GitHub
2. Koyeb هيعمل إعادة نشر تلقائي

### 2. المراقبة
- راقب استهلاك الموارد في Koyeb Dashboard
- Free Plan يكفي لبوت بعدد مستخدمين متوسط

### 3. النسخ الاحتياطي
- قاعدة البيانات في Koyeb مجانية لكن صغيرة
- اعمل backup دوري لقاعدة البيانات

### 4. الأمان
- **أبداً** ما تشارك الـ Tokens أو API Keys
- خلّيهم في Environment Variables فقط

---

## 🎉 مبروك!

البوت بتاعك دلوقتي شغال 24/7 على Koyeb مجاناً! 🚀

أي مشاكل أو استفسارات، راجع الـ Logs في Koyeb.

---

## 📚 موارد إضافية

- [Koyeb Documentation](https://www.koyeb.com/docs)
- [Telegram Bot API](https://core.telegram.org/bots/api)
- [Mastra Framework](https://mastra.ai)
- [Groq Console](https://console.groq.com)
