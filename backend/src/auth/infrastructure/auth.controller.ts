import { Controller, Post } from '@nestjs/common';
import { AuthService } from '../application/auth.service';
import { CreateStaffDto } from 'src/staff/domain/dto/create-staff.dto';

@Controller('auth')
export class AuthController {

    constructor(private readonly authservices: AuthService) {} 

    @Post('login')
    async login() {
        // return this.authservices.loginUser();
    }
    @Post('register')
    async register(createStaffDto: CreateStaffDto) {
        return this.authservices.registerUser(createStaffDto);
    }
}
