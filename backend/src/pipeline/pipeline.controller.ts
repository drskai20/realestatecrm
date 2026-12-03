import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { PipelineService } from './pipeline.service';
import { CreatePipelineStageDto } from './dto/pipeline-stage.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@Controller('pipeline/stages')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PipelineController {
  constructor(private pipelineService: PipelineService) {}

  @Get()
  findAll() {
    return this.pipelineService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pipelineService.findOne(id);
  }

  @Post()
  @Roles('super-admin', 'broker')
  create(@Body() dto: CreatePipelineStageDto, @Body('createdBy') createdBy: string) {
    return this.pipelineService.create(dto, createdBy);
  }

  @Patch(':id')
  @Roles('super-admin', 'broker')
  update(
    @Param('id') id: string,
    @Body() dto: Partial<CreatePipelineStageDto>,
    @Body('updatedBy') updatedBy: string,
  ) {
    return this.pipelineService.update(id, dto, updatedBy);
  }

  @Delete(':id')
  @Roles('super-admin')
  remove(@Param('id') id: string) {
    return this.pipelineService.remove(id);
  }
}