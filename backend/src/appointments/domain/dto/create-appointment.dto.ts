import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString,
  IsEnum,
  IsBoolean,
  IsDate,
  IsNumber,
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
  })
  @IsNotEmpty()
  @IsDate()
  date: Date;

  @ApiProperty({
    description: 'Appointment status',
    example: 'pending',
    enum: ['pending', 'in_progress', 'completed', 'declined'],
  })
  @IsNotEmpty()
  @IsEnum(['pending', 'in_progress', 'completed', 'declined'])
  status: 'pending' | 'in_progress' | 'completed' | 'declined';

  @ApiProperty({ description: 'Unique appointment code', example: 'APPT12345' })
  @IsNotEmpty()
  @IsString()
  code: string;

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

  @ApiProperty({ description: 'Staff ID', example: 2 })
  @IsNotEmpty()
  @IsNumber()
  staff: number;

  @ApiProperty({ description: 'Procedure ID', example: 3 })
  @IsNotEmpty()
  @IsNumber()
  procedure: number;

  @ApiProperty({ description: 'Department ID', example: 4 })
  @IsNotEmpty()
  @IsNumber()
  department: number;

  @ApiProperty({ description: 'Subdepartment ID', example: 5 })
  @IsNotEmpty()
  @IsNumber()
  subdepartment: number;
}
