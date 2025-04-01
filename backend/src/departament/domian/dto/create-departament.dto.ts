import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber} from 'class-validator';

export class CreateDepartamentDto {
    @IsNotEmpty()
    @IsString()
    @ApiProperty({
        description: 'The name of the department',
        example: 'Human Resources',
    })
    name: string;

    @IsNotEmpty()
    @IsString()
    @ApiProperty({
        description: 'The description of the department',
        example: 'Handles recruitment and employee relations',
    })
    description: string;

    @IsNotEmpty()
    @IsString()
    @ApiProperty({
        description: 'The phone number of the departament',
        example: '+1234567890',
    })
    phoneNumber: string;

    @IsNotEmpty()
    @IsString()
    @ApiProperty({
        description: 'The code string of the departament',
        example: '134A',
    })
    code: string;

}