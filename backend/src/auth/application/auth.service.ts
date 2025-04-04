import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateStaffDto } from 'src/staff/domain/dto/create-staff.dto';
import { StaffEntity } from 'src/staff/domain/entities/staff.entity';
import { Repository } from 'typeorm';
import * as jwt from "jsonwebtoken";
import * as bcrypt from "bcrypt";
@Injectable()
export class AuthService {
    private readonly JWT_SECRET = process.env.JWT_SECRET;
    constructor(
        @InjectRepository(StaffEntity)
        private readonly staffRepository: Repository<StaffEntity>
      ) {}
    
  async registerUser(createStaffDto: CreateStaffDto): Promise<StaffEntity> {
    const { name, position, email, password } = createStaffDto;
    const existingUser = await this.staffRepository.findOne({
      where: [{ name }, { email }],
    });

    if (existingUser) {
        throw new ConflictException(
          "The user name or e-mail address is already in use."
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
}

