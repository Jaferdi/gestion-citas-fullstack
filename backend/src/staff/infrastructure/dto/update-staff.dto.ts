import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsIn,
  IsArray,
  IsNumberString,
  IsNumber,
  IsInt,
} from 'class-validator';

export class UpdateStaffDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The name of the staff member',
    example: 'Jose Ferrer',
  })
  name?: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The position or role of the staff member',
    example: 'Public Service Officer',
  })
  position?: string;

  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The email of the staff member',
    example: 'joseferrer@gmail.com',
  })
  email?: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The password of the staff member',
    example: 'securepassword123',
  })
  password?: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The phone number of the staff member',
    example: '+1234567890',
  })
  phoneNumber?: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: 'The photo  of the staff member',
    example:
      'https://www.google.com/url?sa=i&url=https%3A%2F%2Finmofotos.es%2Flistas%2F8-tips-de-como-hacer-buenas-fotos-a-personas%2F&psig=AOvVaw2l1yaGUDBN8S1Pojdykjxf&ust=1744195807715000&source=images&cd=vfe&opi=89978449&ved=0CBEQjRxqFwoTCKCc6-2hyIwDFQAAAAAdAAAAABAE',
  })
  photo: string;

  @IsIn(['active', 'inactive', 'suspended', 'retired'])
  @ApiProperty({
    description: 'The status of the staff member',
    example: 'active',
    enum: ['active', 'inactive', 'suspended', 'retired'],
  })
  status?: 'active' | 'inactive' | 'suspended' | 'retired';

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "The start time of the staff member's workday",
    example: '09:00',
  })
  startTime?: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    description: "The end time of the staff member's workday",
    example: '17:00',
  })
  endTime?: string;

  @IsArray()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The workdays of the staff member',
    example: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  })
  workDays?: string[];

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({
    description:
      'The ID of the subdepartment to which the staff member belongs',
    example: 1,
  })
  department?: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({
    description:
      'The ID of the subdepartment to which the staff member belongs',
    example: 1,
  })
  subdepartment?: number;

  @IsArray()
  @IsInt({ each: true })
  @ApiProperty({
    description: 'List of room IDs the staff is assigned to',
    example: [1, 2, 3],
    type: [Number],
  })
  rooms: number[];
}
