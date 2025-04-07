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
import { CreateProcedureDto } from '../domain/dto/create-procedures.dto';
import { ProceduresRepositoryImpl } from './repositories/procedures.repository.impl';
import { CreateProcedureCase } from '../application/createProceduresCase.usecase';
import { ApiResponse, ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';
import { DeleteProcedureCase } from '../application/deleteProcedureCase.usecase';
import { UpdateProcedureUseCase } from '../application/updateProcedureCase.usecase';
import { UpdateProcedureDto } from '../domain/dto/update-procedures.dto';

@ApiTags('Procedures')
@Controller('procedure')
export class ProcedureController {
  constructor(
    private readonly createProcedureCase: CreateProcedureCase,
    private readonly procedureRepository: ProceduresRepositoryImpl,
    private readonly deleteProcedureCase: DeleteProcedureCase,
    private readonly updateProcedureCase: UpdateProcedureUseCase,
  ) {}

  // Create a new procedure
  @Post('/create')
  @ApiOperation({ summary: 'Create a new procedure' })
  @ApiResponse({ status: 200, description: 'Procedure created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Procedure already exists' })
  create(@Body() createProcedureDto: CreateProcedureDto) {
    return this.createProcedureCase.execute(createProcedureDto);
  }

  // Get all procedures
  @Get()
  @ApiOperation({ summary: 'Get all procedures' })
  @ApiResponse({ status: 200, description: 'List of all procedures' })
  getAllProcedures() {
    return this.procedureRepository.getAllProcedures();
  }

  // Get all procedures with all relations
  @Get('/with-relations')
  @ApiOperation({ summary: 'Get all procedures with all related data' })
  @ApiResponse({
    status: 200,
    description: 'List of all procedures with relations',
  })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  getAllProceduresWithAllRelations() {
    return this.procedureRepository.getAllProceduresWithAllRelations();
  }

  // Get procedure by ID
  @Get('/:id')
  @ApiOperation({ summary: 'Get procedure by ID' })
  @ApiParam({ name: 'id', description: 'ID of the procedure', type: Number })
  @ApiResponse({ status: 200, description: 'Procedure found' })
  @ApiResponse({ status: 404, description: 'Procedure not found' })
  getProcedureById(@Param('id') id: number) {
    return this.procedureRepository.getProcedureById(id);
  }
  // Update procedure
  @Put('/update/:id')
  @ApiOperation({ summary: 'Update a procedure' })
  @ApiParam({
    name: 'id',
    description: 'ID of the procedure to update',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Procedure updated' })
  @ApiResponse({ status: 404, description: 'Procedure not found' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  updateProcedure(
    @Param('id') id: number,
    @Body() updateProcedureDto: UpdateProcedureDto,
  ) {
    return this.updateProcedureCase.execute(id, updateProcedureDto);
  }

  // Delete procedure
  @Delete('/delete/:id')
  @ApiOperation({ summary: 'Delete a procedure' })
  @ApiParam({
    name: 'id',
    description: 'ID of the procedure to delete',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Procedure deleted' })
  @ApiResponse({ status: 404, description: 'Procedure not found' })
  deleteProcedureById(@Param('id') id: number) {
    return this.deleteProcedureCase.execute(id);
  }
}
