const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const cron = require('node-cron');

// Bot konfiqurasiyası
const TARGET_GROUPS = [
    '🇦🇿 𝟗𝟏𝟏 𝐒𝐓𝐎𝐑𝐄 🇦🇿', 
    '🇦🇿 𝐆𝐨𝐥𝐝𝐞𝐧 𝐒𝐡𝐨𝐩𝐩𝐢𝐧𝐠 🇦🇿',
    '𝘽𝙀𝙎𝙏 𝙎𝙃𝙊𝙋🛒', 
    '𝙈𝘼𝙉𝘾𝙃𝙀𝙎𝙏𝙀𝙍 𝙐𝙉𝙄𝙏𝙀𝘿 𝙎𝙃𝙊𝙋👹',
    '𝑯𝑺 𝑺𝒉𝒐𝒑𝒑𝒊𝒏𝒈✅', 
    '🇦🇿𝐂𝐥𝐚𝐬𝐬 𝐒𝐭𝐨𝐫𝐞🇹🇷'
];
const MESSAGE = `✨🎮 MAN CITY SHOP GERİ DÖNDÜ! 🎮✨
💥 Artıq ən sərfəli oyun hesabları buradadır!

🔥 Endirimli acc-lar
🔥 Full güclü və hazır hesablar
🔥 100% təhlükəsiz alış-veriş

💎 Sürpriz xəbər!
👉 Qrupa qoşulan 300 nəfər arasında MEGA ÇƏKİLİŞ keçiriləcək! 🎁

⚡ Şansını qaçırma, sən də qaliblərdən biri ola bilərsən!

👇 İndi qoşul və fürsəti tut:
🌐https://chat.whatsapp.com/GoYdJOmH3cP6WWnHDJoYJp?mode=ac_t`;

// Vaxt məlumatları
let botStartTime = null;
let nextMessageTime = null;
let messageCount = 0;

// WhatsApp client yaradırıq - LocalAuth istifadə edərək sessiya saxlanılır
const client = new Client({
    authStrategy: new LocalAuth({
        clientId: "whatsapp-auto-bot"
    }),
    puppeteer: {
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--single-process',
            '--disable-gpu'
        ]
    }
});

// Azərbaycan vaxtında tarix formatı
function getAzerbaijanTime() {
    return new Date().toLocaleString('az-AZ', {
        timeZone: 'Asia/Baku',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

// Növbəti mesaj vaxtını hesabla
function calculateNextMessageTime() {
    const now = new Date();
    const next = new Date(now.getTime() + 10 * 60 * 1000); // 10 dəqiqə əlavə et
    return next.toLocaleString('az-AZ', {
        timeZone: 'Asia/Baku',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

// Status məlumatlarını göstər
function showStatus() {
    console.log('\n' + '='.repeat(60));
    console.log('📊 BOT STATUS MƏLUMATLARI');
    console.log('='.repeat(60));
    console.log(`🕐 İşə düşmə vaxtı: ${botStartTime}`);
    console.log(`⏰ Növbəti mesaj: ${nextMessageTime}`);
    console.log(`📨 Göndərilən mesaj sayı: ${messageCount}`);
    console.log(`🎯 Hədəf qruplar: ${TARGET_GROUPS.join(', ')}`);
    console.log(`⚡ Hal-hazırda: ${getAzerbaijanTime()}`);
    console.log('='.repeat(60) + '\n');
}

// QR kod göstərmək üçün
client.on('qr', (qr) => {
    console.log('🔗 WhatsApp-a qoşulmaq üçün QR kodu skan edin:');
    qrcode.generate(qr, { small: true });
    console.log('📱 WhatsApp mobil tətbiqində QR kod skan edin');
});

// Uğurla qoşulduqda
client.on('ready', () => {
    botStartTime = getAzerbaijanTime();
    nextMessageTime = calculateNextMessageTime();
    
    console.log('✅ WhatsApp bot hazırdır!');
    console.log('🤖 Bot avtomatik olaraq hər 10 dəqiqədən bir mesaj göndərəcək');
    
    // Status məlumatlarını göstər
    showStatus();
    
    // İlk dəfə qrupları tapırıq
    findAndLogGroups();
    
    // Avtomatik mesaj göndərmə - hər 10 dəqiqədən bir
    startAutoMessaging();
    
    // Hər dəqiqə status yenilə
    setInterval(() => {
        console.log(`⏰ Hal-hazırda: ${getAzerbaijanTime()} | Növbəti mesaj: ${nextMessageTime}`);
    }, 60000); // Hər dəqiqə
});

// Autentifikasiya uğurlu olduqda
client.on('authenticated', () => {
    console.log('🔐 Autentifikasiya uğurludur');
});

// Autentifikasiya uğursuz olduqda
client.on('auth_failure', (msg) => {
    console.error('❌ Autentifikasiya xətası:', msg);
});

// Bağlantı kəsildiyi zaman
client.on('disconnected', (reason) => {
    console.log('🔌 Bağlantı kəsildi:', reason);
    console.log('🔄 Yenidən qoşulmağa çalışır...');
});

// Qrupları tapmaq və log etmək
async function findAndLogGroups() {
    try {
        const chats = await client.getChats();
        const groups = chats.filter(chat => chat.isGroup);
        
        console.log('\n📋 Mövcud qruplar:');
        groups.forEach((group, index) => {
            console.log(`${index + 1}. ${group.name} (${group.participants.length} üzv)`);
        });
        
        console.log(`\n🎯 Hədəf qruplar: ${TARGET_GROUPS.join(', ')}`);
        
        // Hədəf qrupları yoxlayırıq
        const targetGroups = groups.filter(group => 
            TARGET_GROUPS.some(targetName => group.name.includes(targetName))
        );
        
        if (targetGroups.length > 0) {
            console.log('✅ Hədəf qruplar tapıldı:');
            targetGroups.forEach(group => {
                console.log(`   - ${group.name} (${group.participants.length} üzv)`);
            });
        } else {
            console.log('⚠️  Hədəf qruplar tapılmadı. Qrup adlarını yoxlayın.');
            console.log('💡 Məsləhət: Bot-un həmin qruplarda üzv olduğundan əmin olun');
        }
        
    } catch (error) {
        console.error('❌ Qrupları əldə edərkən xəta:', error);
    }
}

// Test mesajı göndərmə funksiyası
async function sendTestMessage() {
    console.log('\n🧪 TEST MESAJI GÖNDƏRİLİR...');
    await sendMessageToGroups();
}

// Avtomatik mesaj göndərmə funksiyası
async function sendMessageToGroups() {
    try {
        const chats = await client.getChats();
        const targetGroups = chats.filter(chat => 
            chat.isGroup && TARGET_GROUPS.some(targetName => 
                chat.name.includes(targetName)
            )
        );

        if (targetGroups.length === 0) {
            console.log('⚠️  Hədəf qrup tapılmadı');
            return;
        }

        console.log(`\n📤 ${getAzerbaijanTime()} - Mesaj göndərilir...`);
        
        let successCount = 0;
        let failCount = 0;
        
        for (const group of targetGroups) {
            try {
                await group.sendMessage(MESSAGE);
                console.log(`✅ Mesaj göndərildi: ${group.name} (${group.participants.length} üzv)`);
                successCount++;
                
                // Qruplar arasında kiçik fasilə
                await new Promise(resolve => setTimeout(resolve, 2000));
                
            } catch (error) {
                console.error(`❌ ${group.name} qrupuna mesaj göndərilmədi:`, error.message);
                failCount++;
            }
        }
        
        messageCount++;
        nextMessageTime = calculateNextMessageTime();
        
        console.log(`\n📊 Mesaj göndərmə nəticəsi:`);
        console.log(`   ✅ Uğurlu: ${successCount} qrup`);
        console.log(`   ❌ Uğursuz: ${failCount} qrup`);
        console.log(`   ⏰ Növbəti mesaj: ${nextMessageTime}`);
        console.log(`   📈 Ümumi göndərilən: ${messageCount} dəfə\n`);
        
    } catch (error) {
        console.error('❌ Mesaj göndərmə xətası:', error);
    }
}

// Avtomatik mesaj göndərmə planlaması
function startAutoMessaging() {
    // Hər 10 dəqiqədən bir mesaj göndər
    cron.schedule('*/10 * * * *', () => {
        sendMessageToGroups();
    });
    
    console.log('⏰ Avtomatik mesaj göndərmə planlandı (hər 10 dəqiqə)');
    
    // İlk mesajı 1 dəqiqə sonra göndər (test üçün)
    setTimeout(() => {
        console.log('\n🚀 İLK TEST MESAJI GÖNDƏRİLİR (1 dəqiqə sonra)...');
        sendTestMessage();
    }, 60000); // 1 dəqiqə
}

// Xəta idarəetməsi
process.on('unhandledRejection', (reason, promise) => {
    console.error('🚨 İdarə edilməmiş Promise xətası:', reason);
});

process.on('uncaughtException', (error) => {
    console.error('🚨 İdarə edilməmiş xəta:', error);
    process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', async () => {
    console.log('\n🛑 Bot dayandırılır...');
    console.log(`📊 Son statistika:`);
    console.log(`   🕐 İşləmə müddəti: ${botStartTime} - ${getAzerbaijanTime()}`);
    console.log(`   📨 Ümumi mesaj sayı: ${messageCount}`);
    await client.destroy();
    process.exit(0);
});

process.on('SIGTERM', async () => {
    console.log('\n🛑 Bot dayandırılır...');
    await client.destroy();
    process.exit(0);
});

// Bot başladılır
console.log('🚀 WhatsApp Bot başladılır...');
console.log(`⏰ Başlatma vaxtı: ${getAzerbaijanTime()}`);
client.initialize();
