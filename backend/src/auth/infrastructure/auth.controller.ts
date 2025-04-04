import { Body, ConflictException, Controller, Get, HttpCode, HttpStatus, Post, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { AuthService } from '../application/auth.service';
import { CreateStaffDto } from 'src/staff/domain/dto/create-staff.dto';
import { RegisterDto } from 'src/commons/domain/dto/register.dto';
import { ApiBearerAuth, ApiConflictResponse, ApiOperation, ApiResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { LoginStaffDto } from 'src/commons/domain/dto/login-staff.dto';
import { JwtAuthGuard } from '../application/jwt-auth.guard';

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
  @Post("register")
  @ApiOperation({ summary: "Crear nuevo personal" })
  @ApiResponse({ status: 201, description: "Personal creado exitosamente" })
  @ApiConflictResponse({
    description: "El nombre de usuario o correo electrónico ya están en uso",
  })
  async register(@Body() registerDto: RegisterDto) {
    try {
      const newStaff = await this.authService.registerStaff(registerDto);
      return {
        message: "Staff create successfully",
        success: true,
        staff: newStaff,
      };
    } catch (error) {
      if (error instanceof ConflictException) {
        throw new ConflictException(
          "The Staff name or e-mail address is already in use."
        );
      }
      throw error;
    }
  }

  @Get("main")
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: "Acceder a la ruta protegida /main/" })
  @ApiResponse({
    status: 200,
    description: "Has accedido a la ruta protegida /main/",
  })
  async getMain(@Req() req) {
    return  req.staff;
  }

  @Post("verify-token")
  @ApiOperation({ summary: "Verify Token" })
  @ApiResponse({ status: 200, description: "Validated Token" })
  @ApiUnauthorizedResponse({ description: "Invalid token" })
  async verifyToken(@Body() { token }: { token: string }) {
    try {
      const decoded = await this.authService.verifyToken(token);
      return { success: true, user: decoded };
    } catch (error) {
      throw new UnauthorizedException("Invalid token");
    }
  }
}
