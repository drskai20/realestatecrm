import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Client as MinioClient } from 'minio';

@Injectable()
export class DocumentsService {
  private minio: MinioClient;
  private bucket: string;

  constructor(private config: ConfigService) {
    this.minio = new MinioClient({
      endPoint: config.get('MINIO_ENDPOINT', 'localhost'),
      port: parseInt(config.get('MINIO_PORT', '9000'), 10),
      useSSL: config.get('MINIO_USE_SSL', 'false') === 'true',
      accessKey: config.get('MINIO_ACCESS_KEY', 'minioadmin'),
      secretKey: config.get('MINIO_SECRET_KEY', 'minioadmin'),
    });
    this.bucket = config.get('MINIO_BUCKET', 'recrm-bucket');
  }

  async uploadFromBase64(filename: string, base64Content: string, uploadedBy: string) {
    const buffer = Buffer.from(base64Content, 'base64');
    await this.minio.putObject(this.bucket, filename, buffer);
    return {
      url: `http://${this.config.get('MINIO_ENDPOINT')}:${this.config.get('MINIO_PORT')}/${this.bucket}/${filename}`,
      minioKey: filename,
      uploadedBy,
    };
  }
}