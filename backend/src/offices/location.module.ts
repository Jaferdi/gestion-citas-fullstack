import { Module } from '@nestjs/common';
import { LocationController } from './infrastructure/location.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LocationEntity } from './domain/entities/office.entity';
import { LocationRepositoryImpl } from './infrastructure/repositories/office.repository.impl';
import { CreateLocationCase } from './application/createOfficeCase.usecase';
import { UpdateLocationUseCase } from './application/updateLocationCase.usecase';
import { DeleteLocationCase } from './application/deleteOfficeCase.usecase';

@Module({
  imports: [TypeOrmModule.forFeature([LocationEntity])],
  controllers: [LocationController],
  providers: [CreateLocationCase, LocationRepositoryImpl,UpdateLocationUseCase,DeleteLocationCase],
  exports:[LocationRepositoryImpl]
})
export class LocationModule {}
