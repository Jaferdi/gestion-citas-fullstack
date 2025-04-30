import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthController } from "./infrastructure/auth.controller";
import { AuthService } from "./application/auth.service";
import { StaffEntity } from "src/staff/infrastructure/entities/staff.entity";
import { StaffRepositoryImpl } from "src/staff/infrastructure/repositories/staff.repository.impl";
import { JwtModule } from "@nestjs/jwt";
import { RoomModule } from "src/room/room.module";

@Module({
  imports: [TypeOrmModule.forFeature([StaffEntity]),
  RoomModule,
  JwtModule.register({
    global: true,
    secret: process.env.JWT_SECRET,
    signOptions: { expiresIn: "1h" },
  })
],
  controllers: [AuthController],
  providers: [AuthService, StaffRepositoryImpl],
})
export class AuthModule {}