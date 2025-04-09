import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { CreateDefaultStaffCase } from 'src/staff/application/create-default-staff.usecase';
import { HttpException } from '@nestjs/common';

@Injectable()
export class DefaultDataService implements OnApplicationBootstrap {
  constructor(private readonly createDefaultStaff: CreateDefaultStaffCase) {}

  async onApplicationBootstrap() {
    try {
      await this.createDefaultStaff.execute();
    } catch (error) {
      if (error instanceof HttpException) {
        console.log('The staff admin already exist');
      } else {
        
        throw error;
      }
    }
  }
}
