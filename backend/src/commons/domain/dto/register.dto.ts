import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsString, IsNotEmpty, IsEmail, Min, MinLength } from 'class-validator';

export class RegisterDto {
  @Transform(({ value }) => value.trim())
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The name of the staff member',
    example: '',
  })
  name: string;
  @Transform(({ value }) => value.trim())
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The position of the staff member',
    example: '',
  })
  position: string;

  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The email of the staff member',
    example: '',
  })
  email: string;

  @Transform(({ value }) => value.trim())
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @ApiProperty({
    description: 'The password of the staff member',
    example: '',
  })
  password: string;
}
