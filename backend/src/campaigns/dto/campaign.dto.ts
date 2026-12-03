import { IsString, IsOptional, IsIn } from 'class-validator';

export class CreateCampaignDto {
  @IsString()
  tenantId: string;

  @IsString()
  name: string;

  @IsString()
  @IsIn(['whatsapp', 'email', 'sms'])
  channel: string;

  @IsOptional()
  audienceFilter?: any;
}