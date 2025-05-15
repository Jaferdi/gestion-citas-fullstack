import { forwardRef, Module } from '@nestjs/common';
import { OfficeController } from './infrastructure/office.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OfficeEntity } from './infrastructure/entities/office.entity';
import { officeRepositoryImpl } from './infrastructure/repositories/office.repository.impl';
import { CreateOfficeCase } from './application/createOfficeCase.usecase';
import { UpdateOfficeUseCase } from './application/updateOfficeCase.usecase';
import { DeleteOfficeCase } from './application/deleteOfficeCase.usecase';
import { DepartamentModule } from 'src/departament/departament.module';
import { LocationModule } from 'src/location/location.module';
import { RoomModule } from 'src/room/room.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([OfficeEntity]),
    forwardRef(() => DepartamentModule),
    LocationModule,
    forwardRef(() => RoomModule),
  ],
  controllers: [OfficeController],
  providers: [
    CreateOfficeCase,
    officeRepositoryImpl,
    UpdateOfficeUseCase,
    DeleteOfficeCase,
  ],
  exports: [officeRepositoryImpl],
})
export class OfficeModule {}
