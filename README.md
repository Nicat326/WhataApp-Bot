# WhatsApp Avtomatik Bot

Bu bot WhatsApp qruplarına avtomatik olaraq hər 10 dəqiqədən bir mesaj göndərir.

## 🚀 Xüsusiyyətlər

- ✅ Avtomatik mesaj göndərmə (hər 10 dəqiqə)
- ✅ Çoxlu qrupa eyni vaxtda mesaj göndərmə
- ✅ QR kod ilə asan qoşulma
- ✅ Stabil işləmə (yenidən başladılanda problem yaratmır)
- ✅ Sessiya saxlanması (LocalAuth)
- ✅ Xəta idarəetməsi

## 📋 Tələblər

- Node.js (v14 və ya daha yeni)
- npm
- WhatsApp hesabı

## 🛠️ Quraşdırma

1. **Layihəni endirin və qovluğa keçin:**
   ```bash
   cd C:\Users\hp\CascadeProjects\WhatsAppBot
   ```

2. **Paketləri quraşdırın:**
   ```bash
   npm install
   ```

3. **Botu başladın:**
   ```bash
   npm start
   ```

4. **QR kodu skan edin:**
   - Terminal-da QR kod görünəcək
   - WhatsApp mobil tətbiqində QR kod skan edin
   - Bot avtomatik olaraq qoşulacaq

## ⚙️ Konfiqurasiya

`bot.js` faylında aşağıdakı parametrləri dəyişə bilərsiniz:

### Qrup adları:
```javascript
const TARGET_GROUPS = ['🖤Qrup', 'Qrupp🔥'];
```

### Mesaj mətni:
```javascript
const MESSAGE = `Sizin mesajınız buraya`;
```

### Vaxt intervalı:
```javascript
// Hər 10 dəqiqə (*/10 * * * *)
// Hər saat üçün: 0 * * * *
// Hər gün üçün: 0 0 * * *
cron.schedule('*/10 * * * *', () => {
    sendMessageToGroups();
});
```

## 🎯 İstifadə

1. **İlk dəfə başladılanda:**
   - QR kod skan edin
   - Bot qoşulacaq və qrupları tapacaq
   - Avtomatik mesaj göndərmə başlayacaq

2. **Sonrakı dəfələr:**
   - Sadəcə `npm start` əmrini işlədin
   - QR kod skan etməyə ehtiyac yoxdur
   - Bot avtomatik qoşulacaq

## 📱 Əmrlər

```bash
# Botu başlatmaq
npm start

# Development rejimində başlatmaq (avtomatik yenidən başlatma)
npm run dev

# Botu dayandırmaq
Ctrl + C
```

## ⚠️ Vacib Qeydlər

1. **Qrup adları:** Bot qrup adlarında hədəf sözləri axtarır. Məsələn, "🖤Qrup" yazıbsınızsa, "🖤Qrup Test" adlı qrup da tapılacaq.

2. **Mesaj limiti:** WhatsApp-ın spam qaydalarına riayət edin. Çox tez-tez mesaj göndərməyin.

3. **İnternet bağlantısı:** Bot internet bağlantısı tələb edir.

4. **WhatsApp Web:** Bot WhatsApp Web texnologiyasından istifadə edir.

## 🔧 Problemlərin həlli

### QR kod görünmür:
```bash
npm install qrcode-terminal
```

### Bot qoşulmur:
- İnternet bağlantısını yoxlayın
- WhatsApp Web-də başqa sessiya açıq olmamalıdır
- `.wwebjs_auth` qovluğunu silin və yenidən cəhd edin

### Qruplar tapılmır:
- Qrup adlarını `TARGET_GROUPS` massivində düzgün yazdığınızdan əmin olun
- Bot-un həmin qruplarda üzv olduğundan əmin olun

### Mesaj göndərilmir:
- Bot-un qrupda mesaj göndərmə icazəsi olmalıdır
- Qrup adminləri tərəfindən məhdudiyyət qoyulmuş ola bilər

## 📁 Fayl strukturu

```
WhatsAppBot/
├── bot.js          # Əsas bot kodu
├── package.json    # Paket konfiqurasiyası
├── README.md       # Bu fayl
└── .wwebjs_auth/   # Sessiya faylları (avtomatik yaranır)
```

## 🛡️ Təhlükəsizlik

- Bot sizin WhatsApp hesabınızdan istifadə edir
- Heç bir məlumat xarici serverə göndərilmir
- Bütün məlumatlar lokal saxlanılır

## 📞 Dəstək

Problem yaşadığınız halda:
1. Terminal-da xəta mesajlarını yoxlayın
2. `.wwebjs_auth` qovluğunu silib yenidən cəhd edin
3. Node.js versiyasını yoxlayın (`node --version`)

---

**Qeyd:** Bu bot şəxsi istifadə üçün nəzərdə tutulub. Kommersiya məqsədləri üçün istifadə edərkən WhatsApp-ın istifadə şərtlərinə riayət edin.
