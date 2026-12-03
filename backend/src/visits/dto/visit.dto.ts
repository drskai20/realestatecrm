import { IsString, IsDateString, IsOptional } from 'class-validator';

export class CreateVisitDto {
  @IsString()
  tenantId: string;

  @IsString()
  leadId: string;

  @IsString()
  propertyId: string;

  @IsString()
  agentId: string;

  @IsDateString()
  scheduledAt: string;

  @IsOptional()
  status?: string;

  @IsOptional()
  feedback?: string;
}