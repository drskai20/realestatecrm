import express from 'express';
import { logger } from 'pino';
import qrcode from 'qrcode-terminal';
import { DefaultOptions, makeWASocket, useSingleFileAuthState, proto } from '@whiskeysockets/baileys';
import axios from 'axios';

const app = express();
const log = logger({ level: 'info' });
const PORT = parseInt(process.env.PORT || '3002', 10);
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:3000';
const SESSION_NAME = process.env.WA_SESSION_NAME || 'recrm_session';

app.use(express.json());

// Baileys WhatsApp socket
let sock: ReturnType<typeof makeWASocket> | null = null;
let qrCode: string | null = null;

async function connect() {
  const { state, saveCreds } = await useSingleFileAuthState(`./${SESSION_NAME}_auth_info.json`);

  sock = makeWASocket({
    printQRInTerminal: true,
    auth: state,
  }) as any;

  sock.ev.on('creds.save', saveCreds);
  sock.ev.on('connection.update', (update) => {
    const { connection, qr } = update;
    if (qr) {
      qrCode = qr;
      qrcode.generate(qr, { small: true });
      log.info('Scan the QR code above to link WhatsApp');
    }
    if (connection === 'open') {
      log.info('WhatsApp connected');
      qrCode = null;
    }
  });

  sock.ev.on('messages.upsert', async ({ messages }) => {
    for (const m of messages) {
      if (m.key.fromMe) continue;
      const body = m.message?.conversation || m.message?.extendedTextMessage?.text || '';
      const from = m.key.remoteJid ?? '';
      log.info(`Incoming from ${from}: ${body}`);

      // Forward to backend webhook to auto-create lead
      try {
        await axios.post(`${BACKEND_URL}/api/v1/whatsapp/webhook`, {
          from,
          body,
          timestamp: m.messageTimestamp,
        });
      } catch (e) {
        log.error('Failed to forward webhook to backend', e);
      }

      // Auto-reply
      await sock?.sendMessage(from, {
        text: `Thanks for contacting RealEstateCRM! We received your message: "${body}". An agent will contact you shortly.`,
      });
    }
  });
}

connect().catch((err) => log.error('WhatsApp connection error', err));

// REST endpoint for backend to send outbound messages
app.post('/api/send', async (req, res) => {
  const { to, message } = req.body;
  if (!sock) {
    return res.status(503).json({ error: 'WhatsApp not connected' });
  }
  try {
    await sock.sendMessage(to, { text: message });
    res.json({ success: true });
  } catch (e) {
    log.error('Send error', e);
    res.status(500).json({ error: 'Failed to send' });
  }
});

app.get('/api/qr', (req, res) => {
  res.json({ qrCode });
});

app.get('/api/status', (req, res) => {
  res.json({ connected: sock ? true : false });
});

app.listen(PORT, '0.0.0.0', () => {
  log.info(`WhatsApp bot listening on http://0.0.0.0:${PORT}`);
});