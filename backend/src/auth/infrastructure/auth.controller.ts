import { Body, Controller, HttpCode, HttpStatus, Post, UnauthorizedException } from '@nestjs/common';
import { AuthService } from '../application/auth.service';
import { CreateStaffDto } from 'src/staff/domain/dto/create-staff.dto';
import { RegisterDto } from 'src/commons/domain/dto/register.dto';
import { ApiOperation, ApiResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { LoginStaffDto } from 'src/commons/domain/dto/login-staff.dto';

@Controller('auth')
export class AuthController {

    constructor(private readonly authService: AuthService) {} 

@HttpCode(HttpStatus.OK)
  @Post("login")
  @ApiOperation({ summary: "Iniciar sesión del personal" })
  @ApiResponse({ status: 200, description: "Inicio de sesión exitoso" })
  @ApiUnauthorizedResponse({ description: "Credenciales incorrectas" })
  async login(@Body() loginStaffDto: LoginStaffDto) {
    const token = await this.authService.login(loginStaffDto);

    if (!token) {
      throw new UnauthorizedException("Credenciales incorrectas");
    }

    return {
      success: true,
      token: token,
    };
  }
    @Post('register')
    async register(@Body() registerDto: RegisterDto) {
        return this.authService.registerStaff(registerDto);
    }
}
