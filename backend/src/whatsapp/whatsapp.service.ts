import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class WhatsappService {
  constructor(private config: ConfigService) {}

  private get provider() {
    return this.config.get('WHATSAPP_PROVIDER', 'baileys');
  }

  async sendMessage(to: string, message: string) {
    if (this.provider === 'baileys') {
      const botUrl = this.config.get('WHATSAPP_BOT_URL', 'http://localhost:3002');
      try {
        await axios.post(`${botUrl}/api/send`, { to, message });
        return { success: true, provider: 'baileys' };
      } catch (e) {
        throw new Error('Failed to send WhatsApp message via Baileys bot');
      }
    }
    // WABA placeholder (official Meta WhatsApp Business API)
    return { success: true, provider: 'waba', note: 'Implement Meta WABA REST call here' };
  }

  async sendProperty(to: string, property: any) {
    const text = `🏠 *${property.title}*\n💰 ${property.price} ${property.currency}\n📍 ${property.address}, ${property.city}\n🛏️ ${property.bhk ?? 'N/A'} BHK\n\nReply for details!`;
    return this.sendMessage(to, text);
  }

  async sendOTP(to: string, otp: string) {
    return this.sendMessage(to, `Your RealEstateCRM OTP is: ${otp}`);
  }

  async webhookHandler(payload: any) {
    // Inbound WhatsApp message -> create/update lead
    console.log('WhatsApp inbound webhook:', JSON.stringify(payload));
    return { received: true };
  }
}