import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthController } from "./infrastructure/auth.controller";
import { AuthService } from "./application/auth.service";
import { StaffEntity } from "src/staff/domain/entities/staff.entity";
import { StaffRepositoryImpl } from "src/staff/infrastructure/repositories/staff.repository.impl";

@Module({
  imports: [TypeOrmModule.forFeature([StaffEntity])],
  controllers: [AuthController],
  providers: [AuthService, StaffRepositoryImpl],
})
export class AuthModule {}