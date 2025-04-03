import { ApiProperty } from '@nestjs/swagger';
import {
  IsOptional,
  IsString,
  IsEnum,
  IsBoolean,
  IsDate,
  IsNumber,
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
  date?: Date;

  @ApiProperty({
    description: 'Appointment status',
    example: 'pending',
    enum: ['pending', 'in_progress', 'completed', 'declined'],
  })
  @IsOptional()
  @IsEnum(['pending', 'in_progress', 'completed', 'declined'])
  status?: 'pending' | 'in_progress' | 'completed' | 'declined';

  @ApiProperty({
    description: 'Unique appointment code',
    example: 'APPT12345',
  })
  @IsOptional()
  @IsString()
  code?: string;

  @ApiProperty({
    description: 'Indicates if the appointment is in-person',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  isCita?: boolean;

  @ApiProperty({ description: 'User ID', example: 1, required: false })
  @IsOptional()
  @IsNumber()
  userId?: number;

  @ApiProperty({ description: 'Staff ID', example: 2, required: false })
  @IsOptional()
  @IsNumber()
  staffId?: number;

  @ApiProperty({ description: 'Procedure ID', example: 3, required: false })
  @IsOptional()
  @IsNumber()
  procedureId?: number;

  @ApiProperty({ description: 'Department ID', example: 4, required: false })
  @IsOptional()
  @IsNumber()
  departmentId?: number;

  @ApiProperty({ description: 'Subdepartment ID', example: 5, required: false })
  @IsOptional()
  @IsNumber()
  subdepartmentId?: number;
}
