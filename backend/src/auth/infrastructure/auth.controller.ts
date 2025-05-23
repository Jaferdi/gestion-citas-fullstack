import {
  Body,
  ConflictException,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UnauthorizedException,
  Res,
} from '@nestjs/common';
import { AuthService } from '../application/auth.service';
import { RegisterDto } from 'src/commons/domain/dto/register.dto';
import {
  ApiConflictResponse,
  ApiOperation,
  ApiResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { LoginStaffDto } from 'src/commons/domain/dto/login-staff.dto';
import { RefreshTokenDto } from './dto/refreshToken.dto';
import { Response } from 'express';

@Controller('auth/')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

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

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Staff Login ' })
  @ApiResponse({ status: 200, description: 'Login successfully ' })
  @ApiUnauthorizedResponse({ description: 'Incorrect credentials' })
  async login(
    @Body() loginStaffDto: LoginStaffDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const { accessToken, refreshToken } =
      await this.authService.login(loginStaffDto);    response.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'development',
      sameSite: 'strict',
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 días en milisegundos
    });

    return { accessToken };
  }

  @Post('refresh')
  async refresh(
    @Body() refreshTokenDto: RefreshTokenDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    try {
      const { refreshToken } = refreshTokenDto;
      const { accessToken } =
        await this.authService.refreshAccessToken(refreshToken);
      return { accessToken };
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Staff Logout' })
  @ApiResponse({ status: 200, description: 'Logout successful' })
  @ApiUnauthorizedResponse({ description: 'Invalid token' })
  async logout(@Res({ passthrough: true }) response: Response) {
    response.clearCookie('refreshToken');
    return { message: 'Logout successful' };
  }
}
