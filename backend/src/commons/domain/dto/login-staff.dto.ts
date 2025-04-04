import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsString, IsNotEmpty, IsEmail } from 'class-validator';

export class LoginStaffDto {
  @IsEmail()
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The email of the staff member',
    example: '',
  })
  email: string;
  @Transform(({ value }) => value.trim())
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The password of the staff member',
    example: '',
  })
  password: string;
}
