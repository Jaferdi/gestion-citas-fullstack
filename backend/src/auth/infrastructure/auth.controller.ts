import {
  Body,
  ConflictException,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from '../application/auth.service';
import { RegisterDto } from 'src/commons/domain/dto/register.dto';
import {
  ApiBearerAuth,
  ApiConflictResponse,
  ApiOperation,
  ApiResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { LoginStaffDto } from 'src/commons/domain/dto/login-staff.dto';
import { JwtAuthGuard } from '../application/guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  @ApiOperation({ summary: 'Staff Login ' })
  @ApiResponse({ status: 200, description: 'Login successfully ' })
  @ApiUnauthorizedResponse({ description: 'Incorrect credentials' })
  async login(@Body() loginStaffDto: LoginStaffDto) {
    const token = await this.authService.login(loginStaffDto);

    if (!token) {
      throw new UnauthorizedException('Incorrect credentials');
    }

    return {
      success: true,
      token: token,
    };
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Staff Logout' })
  @ApiResponse({ status: 200, description: 'Logout successful' })
  @ApiUnauthorizedResponse({ description: 'Invalid token' })
  async logout(@Body() { token }: { token: string }) {
    try {
      const result = await this.authService.logout(token);
      return {
        success: true,
        ...result
      };
    } catch (error) {
      throw new UnauthorizedException(error.message);
    }
  }

  @Post('register')
  @ApiOperation({ summary: 'Create new Staff' })
  @ApiResponse({ status: 201, description: 'Staff create successfully' })
  @ApiConflictResponse({
    description: 'The email address or staff name is already in use.',
  })
  async register(@Body() registerDto: RegisterDto) {
    try {
      const newStaff = await this.authService.registerStaff(registerDto);
      return {
        message: 'Staff create successfully',
        success: true,
        staff: newStaff,
      };
    } catch (error) {
      if (error instanceof ConflictException) {
        throw new ConflictException(
          'The Staff name or e-mail address is already in use.',
        );
      }
      throw error;
    }
  }

  @Get('main')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Acceder a la ruta protegida /main/' })
  @ApiResponse({
    status: 200,
    description: 'Has accedido a la ruta protegida /main/',
  })
  async getMain(@Req() req) {
    return req.staff;
  }

  @Post('verify-token')
  @ApiOperation({ summary: 'Verify Token' })
  @ApiResponse({ status: 200, description: 'Validated Token' })
  @ApiUnauthorizedResponse({ description: 'Invalid token' })
  async verifyToken(@Body() { token }: { token: string }) {
    try {
      const decoded = await this.authService.verifyToken(token);
      return { success: true, user: decoded };
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
