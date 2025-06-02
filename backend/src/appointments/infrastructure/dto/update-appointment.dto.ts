import { ApiProperty } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsOptional,
  IsString,
  IsEnum,
  IsBoolean,
  IsDate,
  IsNumber,
  IsArray,
} from 'class-validator';

export class UpdateAppointmentDto {
  @ApiProperty({
    description: 'Appointment description',
    example: 'Document review',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: 'Appointment date and time',
    example: '2025-04-10T10:00:00Z',
  })
  @IsOptional()
  @IsDate()
  @Type(() => Date)
  date?: Date;

  @ApiProperty({
    description: 'Appointment status',
    example: 'pending',
    enum: ['pending', 'in_progress', 'completed', 'declined'],
  })
  @IsOptional()
  @IsEnum(['pending', 'in_progress', 'completed', 'declined'])
  status?: 'pending' | 'in_progress' | 'completed' | 'declined';

  @IsOptional()
  @IsString()
  code?: string;

  @ApiProperty({
    description: 'Indicates if the appointment is in-person',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  isCita?: boolean;

  @ApiProperty({ description: 'User ID', example: 1 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  user?: number;

  @ApiProperty({ description: 'Staff ID', example: 1 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  staff?: number;

  @ApiProperty({ description: 'Procedure ID', example: 1 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  procedure?: number;

  @ApiProperty({ description: 'Department ID', example: 1 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  department?: number;

  @ApiProperty({ description: 'Subdepartment ID', example: 1 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  subdepartment?: number;

  @ApiProperty({ description: 'Room ID', example: 1 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  room?: number;
  
  @IsOptional()
  @IsString()
  attachmentUrl?: string;

  @IsOptional()
  @IsString()
  attachmentName?: string;


  @IsOptional()
  @IsArray()
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      try {
        return JSON.parse(value);
      } catch (e) {
        return [];
      }
    }
    return value;
  })
  additionalAttachments?: Array<{ name: string; url: string }>;
}
