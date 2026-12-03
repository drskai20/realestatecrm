import {
  Controller,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';
import { DocumentsService } from './documents.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

interface UploadDocumentDto {
  filename: string;
  content: string; // base64 or file URL
  uploadedBy: string;
}

@Controller('documents')
@UseGuards(JwtAuthGuard)
export class DocumentsController {
  constructor(private documentsService: DocumentsService) {}

  @Post('upload')
  upload(@Body() dto: UploadDocumentDto) {
    return this.documentsService.uploadFromBase64(dto.filename, dto.content, dto.uploadedBy);
  }
}