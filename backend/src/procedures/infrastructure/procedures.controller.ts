import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
  UseGuards,
  Query,
} from '@nestjs/common';
import { CreateProcedureDto } from './dto/create-procedures.dto';
import { ProceduresRepositoryImpl } from './repositories/procedures.repository.impl';
import { CreateProcedureUseCase } from '../application/use-cases/createProcedure.usecase';
import {
  ApiResponse,
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { DeleteProcedureUseCase } from '../application/use-cases/deleteProcedure.usecase';
import { UpdateProcedureUseCase } from '../application/use-cases/updateProcedure.usecase';
import { UpdateProcedureDto } from './dto/update-procedures.dto';
import { Roles } from 'src/auth/application/roles.decorator';
import { UnifiedAuthGuard } from 'src/auth/application/guards/unified-auth.guard';

@ApiTags('Procedures')
@Controller('procedures')
export class ProcedureController {  constructor(
    private readonly createProcedureUseCase: CreateProcedureUseCase,
    private readonly procedureRepository: ProceduresRepositoryImpl,
    private readonly deleteProcedureUseCase: DeleteProcedureUseCase,
    private readonly updateProcedureUseCase: UpdateProcedureUseCase,
  ) {}

  // Create a new procedure
  @Post('/create')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Create a new procedure' })
  @ApiResponse({ status: 200, description: 'Procedure created' })  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Procedure already exists' })
  create(@Body() createProcedureDto: CreateProcedureDto) {
    return this.createProcedureUseCase.execute(createProcedureDto);
  }

  // Get all procedures
  @Get()
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get all procedures' })
  @ApiResponse({ status: 200, description: 'List of all procedures' })
  @ApiResponse({ status: 404, description: 'No procedures found' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  getAllProcedures() {
    return this.procedureRepository.getAllProcedures();
  }

  @Get('/paginated')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get all procedures paginated' })
  @ApiResponse({
    status: 200,
    description: 'List of all procedures paginated',
  })
  @ApiResponse({ status: 404, description: 'No procedures found' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  getAllProceduresPaginated(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.procedureRepository.getAllProceduresPaginated(page, limit);
  }

  // Get all procedures with all relations
  @Get('/with-relations')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get all procedures with all related data' })
  @ApiResponse({
    status: 200,
    description: 'List of all procedures with relations',
  })
  @ApiResponse({ status: 404, description: 'No procedures found' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  getAllProceduresWithAllRelations() {
    return this.procedureRepository.getAllProceduresWithAllRelations();
  }

  // Get procedure by ID
  @Get('/:id')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get procedure by ID' })
  @ApiParam({ name: 'id', description: 'ID of the procedure', type: Number })
  @ApiResponse({ status: 200, description: 'Procedure found' })
  @ApiResponse({ status: 404, description: 'Procedure not found' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  getProcedureById(@Param('id') id: number) {
    return this.procedureRepository.getProcedureById(id);
  }
  // Update procedure
  @Put('/update/:id')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Update a procedure' })
  @ApiParam({
    name: 'id',
    description: 'ID of the procedure to update',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Procedure updated' })
  @ApiResponse({ status: 404, description: 'Procedure not found' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Internal server error' })  updateProcedure(
    @Param('id') id: number,
    @Body() updateProcedureDto: UpdateProcedureDto,
  ) {
    return this.updateProcedureUseCase.execute(id, updateProcedureDto);
  }

  // Delete procedure
  @Delete('/delete/:id')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Delete a procedure' })
  @ApiParam({
    name: 'id',
    description: 'ID of the procedure to delete',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Procedure deleted' })
  @ApiResponse({ status: 404, description: 'Procedure not found' })
  @ApiResponse({ status: 500, description: 'Internal server error' })  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 409, description: 'Procedure cannot be deleted' })
  deleteProcedureById(@Param('id') id: number) {
    return this.deleteProcedureUseCase.execute(id);
  }
}
