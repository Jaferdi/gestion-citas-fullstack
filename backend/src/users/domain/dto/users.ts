import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEmail,IsOptional, IsIn } from 'class-validator';

export class CreateUserDto {
    @IsNotEmpty()
    @IsString()
    @ApiProperty({
        description: 'The first name of the user',
        example: 'Jose',
    })
    firstname: string;

    @IsNotEmpty()
    @IsString()
    @ApiProperty({
        description: 'The last name of the user',
        example: 'Ferrer',
    })
    lastname: string;

    @IsEmail()
    @IsNotEmpty()
    @ApiProperty({
        description: 'The email of the user',
        example: 'Josemanuel@gmail.com',
    })
    email: string;

    @IsNotEmpty()
    @IsString()
    @ApiProperty({
        description: 'The password of the user',
        example: 'pepito',
    })
    password: string;

    @IsOptional()
    @IsString()
    @ApiProperty({
        description: 'The DNI of the user',
        example: '12345678A',
    })
    dni?: string;

    @IsOptional()
    @IsString()
    @ApiProperty({
        description: 'The phone number of the user',
        example: '+34123456789',
    })
    phoneNumber?: string;

    @IsIn(['ciudadano', 'empleado', 'administrador'])
    @ApiProperty({
        description: 'The role of the user',
        example: 'ciudadano',
        enum: ['ciudadano', 'empleado', 'administrador'],
    })
    role: 'ciudadano' | 'empleado' | 'administrador';
}

