import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginUserDto } from 'src/commons/domain/dto/login-user.dto';
import { UserRepositoryImpl } from 'src/users/infrastructure/repositories/users.repository.impl';
import { UserJwtPayload } from '../infrastructure/user-jwt-payload.interface';

@Injectable()
export class UserAuthService {
  private readonly JWT_SECRET =
    process.env.USER_JWT_SECRET || process.env.JWT_SECRET;
  private readonly JWT_REFRESH_SECRET =
    process.env.USER_JWT_REFRESH_SECRET || process.env.JWT_REFRESH_SECRET;
  private readonly invalidatedTokens: Set<string> = new Set();

  constructor(
    private readonly userRepository: UserRepositoryImpl,
    private readonly jwtService: JwtService,
  ) {}

  private ensureSecrets() {
    if (!this.JWT_SECRET || !this.JWT_REFRESH_SECRET) {
      throw new Error(
        'JWT_SECRET or JWT_REFRESH_SECRET are not defined in the environment variables.',
      );
    }
  }

  async login(
    loginUserDto: LoginUserDto,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    const { dni, password } = loginUserDto;

    const user = await this.userRepository.getUserByDni(dni);

    if (!user) {
      throw new UnauthorizedException('Incorrect credentials');
    }

    if (!user.password) {
      throw new UnauthorizedException('Incorrect credentials');
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      throw new UnauthorizedException('Incorrect credentials');
    }

    const payload: UserJwtPayload = {
      id: user.id,
      firstname: user.firstname,
      lastname: user.lastname,
      email: user.email,
      phoneNumber: user.phoneNumber ?? '',
      dni: user.dni ?? '',
      role: user.role,
    };

    this.ensureSecrets();

    const accessToken = this.jwtService.sign(payload, {
      secret: this.JWT_SECRET,
      expiresIn: '1h',
    });

    const refreshToken = this.jwtService.sign(payload, {
      secret: this.JWT_REFRESH_SECRET,
      expiresIn: '7d',
    });

    return { accessToken, refreshToken };
  }

  async refreshAccessToken(
    refreshToken: string,
  ): Promise<{ accessToken: string }> {
    try {
      this.ensureSecrets();

      if (!refreshToken) {
        throw new UnauthorizedException('Refresh token not provided');
      }

      const decoded = this.jwtService.verify(refreshToken, {
        secret: this.JWT_REFRESH_SECRET,
      });

      const payload: UserJwtPayload = {
        id: decoded.id,
        firstname: decoded.firstname,
        lastname: decoded.lastname,
        email: decoded.email,
        phoneNumber: decoded.phoneNumber,
        dni: decoded.dni,
        role: decoded.role,
      };

      const accessToken = this.jwtService.sign(payload, {
        secret: this.JWT_SECRET,
        expiresIn: '1h',
      });

      return { accessToken };
    } catch (error) {
      console.error('Error verifying refresh token:', error.message);
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async logout(token: string): Promise<{ message: string }> {
    if (!token) {
      throw new UnauthorizedException('Token is required');
    }

    try {
      await this.verifyToken(token);
      this.invalidatedTokens.add(token);
      return { message: 'Logout successful' };
    } catch (error) {
      throw new UnauthorizedException(`Invalid token: ${error.message}`);
    }
  }

  async verifyToken(token: string): Promise<any> {
    try {
      this.ensureSecrets();

      if (this.invalidatedTokens.has(token)) {
        throw new UnauthorizedException('Token has been invalidated');
      }

      return this.jwtService.verify(token, {
        secret: this.JWT_SECRET,
      });
    } catch (error) {
      throw new UnauthorizedException(`Invalid token: ${error.message}`);
    }
  }
}
