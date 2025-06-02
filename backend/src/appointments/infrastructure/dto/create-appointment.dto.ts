import { ApiProperty } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsString,
  IsEnum,
  IsBoolean,
  IsDate,
  IsNumber,
  IsOptional,
  IsArray,
} from 'class-validator';

export class CreateAppointmentDto {
  @ApiProperty({
    description: 'Appointment description',
    example: 'Document review',
  })
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty({
    description: 'Appointment date and time',
    example: '2025-04-10T10:00:00Z',
    type: String,
    format: 'date-time',
  })
  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  date: Date;

  @IsOptional()
  @IsString()
  code?: string;

  @ApiProperty({
    description: 'Indicates if the appointment is in-person',
    example: true,
  })
  @IsNotEmpty()
  @IsBoolean()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  isCita: boolean;

  @ApiProperty({ description: 'User ID', example: 1 })
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  user: number;

  @ApiProperty({ description: 'Procedure ID', example: 1 })
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  procedure: number;

  @ApiProperty({ description: 'Department ID', example: 1 })
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  department: number;

  @ApiProperty({ description: 'Subdepartment ID', example: 1 })
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  subdepartment: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @ApiProperty({
    description: 'The ID of the staff member',
    example: 1,
    required: false,
  })
  staff?: number;

  @ApiProperty({ description: 'Room/Office ID', example: 1 })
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
