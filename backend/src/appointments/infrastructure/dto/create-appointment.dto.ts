import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsString,
  IsEnum,
  IsBoolean,
  IsDate,
  IsNumber,
  IsOptional,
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
  isCita: boolean;

  @ApiProperty({ description: 'User ID', example: 1 })
  @IsNotEmpty()
  @IsNumber()
  user: number;

  @ApiProperty({ description: 'Procedure ID', example: 1 })
  @IsNotEmpty()
  @IsNumber()
  procedure: number;

  @ApiProperty({ description: 'Department ID', example: 1 })
  @IsNotEmpty()
  @IsNumber()
  department: number;

  @ApiProperty({ description: 'Subdepartment ID', example: 1 })
  @IsNotEmpty()
  @IsNumber()
  subdepartment: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({
    description: 'The ID of the staff member',
    example: 1,
    required: false,
  })
  staff?: number;
  
  @ApiProperty({ description: 'Room/Office ID', example: 1 })
  @IsOptional()
  @IsNumber()
  room?: number;
}
