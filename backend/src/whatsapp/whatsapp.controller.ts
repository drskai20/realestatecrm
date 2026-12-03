import {
  Controller,
  Post,
  Body,
  Get,
  Query,
  UseGuards,
} from '@nestjs/common';
import { WhatsappService } from './whatsapp.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public } from '../common/decorators/public.decorator';

@Controller('whatsapp')
export class WhatsappController {
  constructor(private whatsappService: WhatsappService) {}

  @Post('send')
  @UseGuards(JwtAuthGuard)
  send(@Body() dto: { to: string; message: string }) {
    return this.whatsappService.sendMessage(dto.to, dto.message);
  }

  @Post('property')
  @UseGuards(JwtAuthGuard)
  sendProperty(@Body() dto: { to: string; property: any }) {
    return this.whatsappService.sendProperty(dto.to, dto.property);
  }

  @Post('otp')
  sendOTP(@Body() dto: { to: string; otp: string }) {
    return this.whatsappService.sendOTP(dto.to, dto.otp);
  }

  @Post('webhook')
  @Public()
  webhook(@Body() payload: any) {
    return this.whatsappService.webhookHandler(payload);
  }

  @Get('webhook')
  @Public()
  verify(@Query('hub.challenge') challenge: string) {
    // WhatsApp webhook verification
    return challenge;
  }
}