import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import { CreateOfficeDto } from '../domain/dto/create-office.dto';
import { UpdateOfficeDto } from '../domain/dto/update-office.dto';
import { officeRepositoryImpl } from './repositories/office.repository.impl';
import { CreateOfficeCase } from '../application/createOfficeCase.usecase';
import { UpdateOfficeUseCase } from '../application/updateOfficeCase.usecase';
import { DeleteOfficeCase } from '../application/deleteOfficeCase.usecase';
import { ApiResponse, ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';

@ApiTags('Office')
@Controller('office')
export class OfficeController {
  constructor(
    private readonly createOfficeCase: CreateOfficeCase,
    private readonly officeRepository: officeRepositoryImpl,
    private readonly updateOfficeCase: UpdateOfficeUseCase,
    private readonly deleteOfficeCase: DeleteOfficeCase,
  ) {}

  // Create a new Office
  @Post('/create')
  @ApiOperation({ summary: 'Create a new Office' })
  @ApiResponse({ status: 200, description: 'Office created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  create(@Body() createOfficeDto: CreateOfficeDto) {
    return this.createOfficeCase.execute(createOfficeDto);
  }

  // Get all Office 
  @Get()
  @ApiOperation({ summary: 'Get all Office' })
  @ApiResponse({ status: 200, description: 'List of all Office' })
  getAllOffice() {
    return this.officeRepository.getAllOffice();
  }

  // Get Office with relations
  @Get('/-with-relations')
  @ApiOperation({ summary: 'Get Office with relations' })
  @ApiResponse({ status: 200, description: 'Office with Relations' })
  getAllOfficeWithAllRelations() {
    return this.officeRepository.getAllOfficeWithAllRelations();
  }

   // Get Office with relations by ID
   @Get('/-with-relationS/:id')
   @ApiOperation({ summary: 'Get Office with relations' })
   @ApiResponse({ status: 200, description: 'Office with Relations' })
   @ApiParam({
    name: 'id',
    description: 'ID of the Office to search',
    example: 1,
    type: Number,
  })
   getOfficeByWithAllRelationsBydId(@Param('id') id: number) {
     return this.officeRepository.getOfficeByIdWithAllRelations(id);
   }

  // Get Office by ID
  @Get('/:id')
  @ApiOperation({ summary: 'Get Office by ID' })
  @ApiParam({ name: 'id', description: 'ID of the Office', type: Number })
  @ApiResponse({ status: 200, description: 'Office found' })
  @ApiResponse({ status: 404, description: 'Office not found' })
  getOfficeById(@Param('id') id: number) {
    return this.officeRepository.getOfficeById(id);
  }

  // Update Office
  @Put('/update/:id')
  @ApiOperation({ summary: 'Update an existing Office' })
  @ApiParam({
    name: 'id',
    description: 'ID of the Office to update',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Office updated' })
  @ApiResponse({ status: 404, description: 'Office not found' })
  updateOffice(@Param('id') id: number, @Body() office: UpdateOfficeDto) {
    return this.updateOfficeCase.execute(id, office);
  }

  // Delete Office
  @Delete('/delete/:id')
  @ApiOperation({ summary: 'Delete a Office' })
  @ApiParam({
    name: 'id',
    description: 'ID of the Office to delete',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Office deleted' })
  @ApiResponse({ status: 404, description: 'Office not found' })
  deleteOffice(@Param('id') id: number) {
    return this.deleteOfficeCase.execute(id);
  }
}
