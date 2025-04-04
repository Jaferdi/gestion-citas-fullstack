import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { StaffEntity } from 'src/staff/domain/entities/staff.entity';
import { Repository } from 'typeorm';
import * as jwt from "jsonwebtoken";
import * as bcrypt from "bcrypt";
import { RegisterDto } from 'src/commons/domain/dto/register.dto';
import { LoginStaffDto } from 'src/commons/domain/dto/login-staff.dto';
import { JwtPayload } from '../infrastructure/jwt-payload.interface';
@Injectable()
export class AuthService {
    private readonly JWT_SECRET = process.env.JWT_SECRET;
    constructor(
        @InjectRepository(StaffEntity)
        private readonly staffRepository: Repository<StaffEntity>
      ) {}
    
  async registerStaff(registerDto: RegisterDto): Promise<StaffEntity> {
    const { name, position, email, password } = registerDto;
    const existingStaff = await this.staffRepository.findOne({
      where: [{ name }, { email }],
    });

    if (existingStaff) {
        throw new ConflictException(
          "The Staff name or e-mail address is already in use."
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

    async login(loginStaffDto: LoginStaffDto): Promise<string | null> {
        const { email, password } = loginStaffDto;
        const staff = await this.staffRepository.findOne({
          where: { email: email },
        });
    
        if (!staff) {
          throw new UnauthorizedException("Credenciales incorrectas");
        }
    
        const passwordMatch = await bcrypt.compare(password, staff.password);
    
        if (!passwordMatch) {
          throw new UnauthorizedException("Credenciales incorrectas");
        }
    
        const payload: JwtPayload = {
          name: staff.name,
          position: staff.position,
          email: staff.email,
        };

        if (!this.JWT_SECRET) {
            throw new Error("JWT_SECRET is not defined in the environment variables.");
        }
        const token = jwt.sign(payload, this.JWT_SECRET, { expiresIn: "300h" });
    
        return token;
      }

      async verifyToken(token: string): Promise<any> {
        try {
          if (!this.JWT_SECRET) {
            throw new Error("JWT_SECRET is not defined in the environment variables.");
          }
          const decoded = jwt.verify(token, this.JWT_SECRET);
          return decoded;
        } catch (error) {
          throw new UnauthorizedException("Invalid token");
        }
      }

}

