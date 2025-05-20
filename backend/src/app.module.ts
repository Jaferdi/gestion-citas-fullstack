import { Module } from '@nestjs/common';
import { CONFIG_DATABASE } from './commons/infrastructure/config-database';
import { StaffModule } from './staff/staff.module';
import { UsersModule } from './users/users.module';
import { DepartamentModule } from './departament/departament.module';
import * as dotenv from 'dotenv';
import { SubDeparmentModule } from './subdepartment/subDepartment.module';
import { ProcedureModule } from './procedures/procedures.module';
import { AppointmentsModule } from './appointments/appointments.module';
import { CodeGenerationService } from './commons/infrastructure/services/code-generation.service';
import { AuthModule } from './auth/auth.module';
import { MulterModule } from '@nestjs/platform-express';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { LocationModule } from './location/location.module';
import { OfficeModule } from './offices/office.module';
import { RoomModule } from './room/room.module';
import { NotificationsModule } from './notifications/notifications.module';
dotenv.config();
@Module({
  imports: [
    CONFIG_DATABASE(),
    UsersModule,
    StaffModule,
    DepartamentModule,
    SubDeparmentModule,
    ProcedureModule,
    AppointmentsModule,
    OfficeModule,
    RoomModule,
    AuthModule,
    LocationModule,
    NotificationsModule,
    MulterModule.register({
      dest: './uploads',
      limits: {
        fileSize: 5 * 1024 * 1024,
      },
      fileFilter: (req, file, callback) => {
        const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
        if (allowedTypes.includes(file.mimetype)) {
          callback(null, true);
        } else {
          callback(
            new Error(
              'Invalid file type. Only JPEG, PNG, and PDF are allowed.',
            ),
            false,
          );
        }
      },
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }),
  ],
  controllers: [],
  providers: [CodeGenerationService],
})
export class AppModule {}
