import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { StaffEntity } from 'src/staff/infrastructure/entities/staff.entity';
import { Repository } from 'typeorm';
import * as jwt from 'jsonwebtoken';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from 'src/commons/domain/dto/register.dto';
import { LoginStaffDto } from 'src/commons/domain/dto/login-staff.dto';
import { JwtPayload } from '../infrastructure/jwt-payload.interface';

@Injectable()
export class AuthService {
  private readonly JWT_SECRET = process.env.JWT_SECRET;
  private readonly JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
  private readonly invalidatedTokens: Set<string> = new Set();

  constructor(
    @InjectRepository(StaffEntity)
    private readonly staffRepository: Repository<StaffEntity>,
  ) {}

  private ensureSecrets() {
    if (!this.JWT_SECRET || !this.JWT_REFRESH_SECRET) {
      throw new Error(
        'JWT_SECRET or JWT_REFRESH_SECRET are not defined in the environment variables.',
      );
    }
  }

  async registerStaff(registerDto: RegisterDto): Promise<StaffEntity> {
    const { name, position, email, password } = registerDto;

    const existingStaff = await this.staffRepository.findOne({
      where: [{ name }, { email }],
    });

    if (existingStaff) {
      throw new ConflictException(
        'The Staff name or e-mail address is already in use.',
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const staff = this.staffRepository.create({
      name,
      position,
      email,
      password: hashedPassword,
    });

    return this.staffRepository.save(staff);
  }

  async login(
    loginStaffDto: LoginStaffDto,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    const { email, password } = loginStaffDto;

    const staff = await this.staffRepository.findOne({ where: { email } });

    if (!staff) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    const passwordMatch = await bcrypt.compare(password, staff.password);

    if (!passwordMatch) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    const payload: JwtPayload = {
      id: staff.id,
      name: staff.name,
      position: staff.position,
      email: staff.email,
      role: staff.role,
    };

    this.ensureSecrets();

    const accessToken = jwt.sign(payload, this.JWT_SECRET!, {
      expiresIn: '15m',
    });

    const refreshToken = jwt.sign(payload, this.JWT_REFRESH_SECRET!, {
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

      const decoded: any = jwt.verify(refreshToken, this.JWT_REFRESH_SECRET!);

      const payload: JwtPayload = {
        id: decoded.id,
        name: decoded.name,
        position: decoded.position,
        email: decoded.email,
        role: decoded.role,
      };

      const accessToken = jwt.sign(payload, this.JWT_SECRET!, {
        expiresIn: '15m',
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
      console.error('Token verification failed:', error.message);
      throw new UnauthorizedException(`Invalid token: ${error.message}`);
    }
  }

  async verifyToken(token: string): Promise<any> {
    try {
      this.ensureSecrets();

      if (this.invalidatedTokens.has(token)) {
        throw new UnauthorizedException('Token has been invalidated');
      }

      const decoded = jwt.verify(token, this.JWT_SECRET!);
      return decoded;
    } catch (error) {
      console.error('Token verification failed:', error.message);
      throw new UnauthorizedException(`Invalid token: ${error.message}`);
    }
  }
}
