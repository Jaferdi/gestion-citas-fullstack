import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthController } from "./infrastructure/auth.controller";
import { AuthService } from "./application/auth.service";
import { StaffEntity } from "src/staff/infrastructure/entities/staff.entity";
import { StaffRepositoryImpl } from "src/staff/infrastructure/repositories/staff.repository.impl";
import { JwtModule } from "@nestjs/jwt";
import { RoomModule } from "src/room/room.module";
import { UserAuthController } from "./infrastructure/user-auth.controller";
import { UserAuthService } from "./application/user-auth.service";
import { UsersEntity } from "src/users/domain/entities/user.entity";
import { UserRepositoryImpl } from "src/users/infrastructure/repositories/users.repository.impl";
import { UsersModule } from "src/users/users.module";

@Module({
  imports: [
    TypeOrmModule.forFeature([StaffEntity, UsersEntity]),
    RoomModule,
    UsersModule,
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: "1h" },
    })
  ],
  controllers: [AuthController, UserAuthController],
  providers: [
    AuthService, 
    StaffRepositoryImpl,
    UserAuthService
  ],
})
export class AuthModule {}