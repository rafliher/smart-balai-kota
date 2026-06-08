import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { Client as MinioClient } from 'minio';
import { randomUUID } from 'node:crypto';

@Injectable()
export class StorageService implements OnModuleInit {
  private readonly logger = new Logger('Storage');
  private client!: MinioClient;
  private bucket = process.env.MINIO_BUCKET ?? 'smart-balai-kota';

  async onModuleInit() {
    this.client = new MinioClient({
      endPoint: process.env.MINIO_ENDPOINT ?? 'localhost',
      port: Number(process.env.MINIO_PORT ?? 9000),
      useSSL: process.env.MINIO_USE_SSL === 'true',
      accessKey: process.env.MINIO_ACCESS_KEY ?? 'sbk-minio',
      secretKey: process.env.MINIO_SECRET_KEY ?? 'sbk-minio-secret',
    });

    try {
      const exists = await this.client.bucketExists(this.bucket);
      if (!exists) {
        await this.client.makeBucket(this.bucket, 'us-east-1');
        this.logger.log(`Bucket created: ${this.bucket}`);
      }
    } catch (e) {
      this.logger.warn(`MinIO not reachable during init: ${(e as Error).message}`);
    }
  }

  buildKey(prefix: string, filename: string) {
    return `${prefix}/${new Date().toISOString().slice(0, 10)}/${randomUUID()}-${filename}`;
  }

  async presignedPutUrl(key: string, expirySeconds = 60 * 10) {
    return this.client.presignedPutObject(this.bucket, key, expirySeconds);
  }

  async presignedGetUrl(key: string, expirySeconds = 60 * 10) {
    return this.client.presignedGetObject(this.bucket, key, expirySeconds);
  }

  async remove(key: string) {
    await this.client.removeObject(this.bucket, key);
  }
}
