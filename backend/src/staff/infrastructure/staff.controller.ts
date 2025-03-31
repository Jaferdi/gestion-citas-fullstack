import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CreateStaffDto } from '../domain/dto/create-staff.dto';
import { UpdateStaffDto } from '../domain/dto/update-staff.dto';
import { StaffRepositoryImpl } from './repositories/staff.repository.impl';
import { ApiResponse, ApiTags } from '@nestjs/swagger';

@Controller('staff')
export class StaffController {
  constructor(private readonly staffRepository: StaffRepositoryImpl ) {}
  @ApiTags('Staff')
  @ApiResponse({ status: 200, description: 'Staff created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Email exists' })
  @Post()
  create(@Body() createStaffDto: CreateStaffDto) {
    return this.staffRepository.createStaff(createStaffDto);
  }

}
