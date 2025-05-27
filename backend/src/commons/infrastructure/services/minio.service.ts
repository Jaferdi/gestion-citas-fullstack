import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as Minio from 'minio';

@Injectable()
export class MinioService implements OnModuleInit {
  private minioClient: Minio.Client;
  private readonly bucketName: string;
  private readonly logger = new Logger(MinioService.name);

  constructor(private configService: ConfigService) {
    // Get MinIO configuration from environment variables
    this.minioClient = new Minio.Client({
      endPoint: this.configService.get('MINIO_ENDPOINT', 'localhost'),
      port: parseInt(this.configService.get('MINIO_PORT', '9000')),
      useSSL: this.configService.get('MINIO_USE_SSL', 'false') === 'true',
      accessKey: this.configService.get('MINIO_ACCESS_KEY', 'changeme'),
      secretKey: this.configService.get('MINIO_SECRET_KEY', 'changeme'),
    });

    this.bucketName = this.configService.get('MINIO_BUCKET_NAME', 'citas');
  }

  async onModuleInit() {
    try {
      await this.initBucket();
      this.logger.log(`Connected to MinIO and bucket '${this.bucketName}' is ready`);
    } catch (error) {
      this.logger.error(`Failed to initialize MinIO bucket: ${error.message}`);
    }
  }

  private async initBucket(): Promise<void> {
    const bucketExists = await this.minioClient.bucketExists(this.bucketName);
    if (!bucketExists) {
      await this.minioClient.makeBucket(this.bucketName, 'us-east-1');
      this.logger.log(`Bucket '${this.bucketName}' created successfully`);
    }
  }  async uploadFile(fileName: string, fileBuffer: Buffer, contentType: string): Promise<string> {
    try {
      console.log(`Uploading file: ${fileName}, Size: ${fileBuffer.length} bytes, Type: ${contentType}`);
      
      // Set public read policy on the object
      const metadata = {
        'Content-Type': contentType,
        'x-amz-acl': 'public-read',
      };
      
      await this.minioClient.putObject(
        this.bucketName,
        fileName,
        fileBuffer,
        fileBuffer.length,
        metadata
      );
      
      // Get MinIO endpoint and port for URL generation
      const endpoint = this.configService.get('MINIO_ENDPOINT', 'localhost');
      const port = this.configService.get('MINIO_PORT', '9000');
      
      // Configure policy to make the bucket public
      await this.setBucketPolicy();
      
      // Return the file URL
      const fileUrl = `http://${endpoint}:${port}/${this.bucketName}/${fileName}`;
      console.log(`File uploaded successfully. URL: ${fileUrl}`);
      
      return fileUrl;
    } catch (error) {
      this.logger.error(`Failed to upload file ${fileName}: ${error.message}`);
      throw error;
    }
  }
  
  private async setBucketPolicy(): Promise<void> {
    try {
      // Create a policy that allows public access to all objects in the bucket
      const policy = {
        Version: '2012-10-17',
        Statement: [
          {
            Effect: 'Allow',
            Principal: '*',
            Action: ['s3:GetObject'],
            Resource: [`arn:aws:s3:::${this.bucketName}/*`],
          },
        ],
      };
      
      await this.minioClient.setBucketPolicy(
        this.bucketName,
        JSON.stringify(policy)
      );
      
      this.logger.log(`Set public read policy for bucket: ${this.bucketName}`);
    } catch (error) {
      this.logger.error(`Failed to set bucket policy: ${error.message}`);
    }
  }

  async getFileUrl(fileName: string, expiryInSeconds = 3600): Promise<string> {
    // Generate a presigned URL that expires after specified time
    return await this.minioClient.presignedGetObject(
      this.bucketName,
      fileName,
      expiryInSeconds
    );
  }

  async deleteFile(fileName: string): Promise<void> {
    await this.minioClient.removeObject(this.bucketName, fileName);
  }

  async listFiles(prefix = ''): Promise<string[]> {
    const fileNames: string[] = [];
    const stream = this.minioClient.listObjects(this.bucketName, prefix, true);
    
    return new Promise((resolve, reject) => {
      stream.on('data', (obj) => {
        if (obj.name) {
          fileNames.push(obj.name);
        }
      });
      
      stream.on('error', reject);
      stream.on('end', () => resolve(fileNames));
    });
  }
}