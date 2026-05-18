const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

let isReady = false;
const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

// Set up WhatsApp client
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        executablePath: fs.existsSync(chromePath) ? chromePath : undefined,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-gpu',
            '--disable-extensions'
        ]
    }
});

client.on('qr', (qr) => {
    console.log('\n======================================================');
    console.log('📱 SCAN THIS QR CODE WITH WHATSAPP TO LINK YOUR ACCOUNT');
    console.log('======================================================\n');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    isReady = true;
    console.log('\n🟩 WHATSAPP IS READY AND LINKED!');
});

client.on('disconnected', () => {
    isReady = false;
    console.log('\nWhatsApp disconnected. Restart the server and scan again if needed.');
});

// Start the client
client.initialize();

// REST API endpoint to send raw messages
app.post('/send', async (req, res) => {
    const { to, message } = req.body;
    try {
        if (!isReady) {
            return res.status(503).json({ error: 'WhatsApp is not ready. Scan the QR code first.' });
        }

        if (!to || !message) {
            return res.status(400).json({ error: 'Both "to" and "message" are required.' });
        }

        const targetNumber = to.includes('@c.us') ? to : `91${to}@c.us`;
        await client.sendMessage(targetNumber, message);
        console.log(`[SUCCESS] Message dispatched to ${targetNumber}\nPreview: ${message.split('\n')[0]}...`);
        res.json({ success: true });
    } catch (err) {
        console.error('[ERROR] Failed to send message:', err);
        res.status(500).json({ error: err.toString() });
    }
});

app.get('/status', (req, res) => {
    res.json({ ready: isReady });
});

const PORT = 3005;
app.listen(PORT, () => console.log(`🚀 PulseFlow WhatsApp API Server running on port ${PORT}...`));
