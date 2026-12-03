import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PipelineStage } from './entities/pipeline-stage.entity';
import { CreatePipelineStageDto } from './dto/pipeline-stage.dto';

@Injectable()
export class PipelineService {
  constructor(
    @InjectRepository(PipelineStage)
    private stageRepository: Repository<PipelineStage>,
  ) {}

  findAll() {
    return this.stageRepository.find({
      where: { deletedAt: null },
      order: { sortOrder: 'ASC' },
    });
  }

  async findOne(id: string) {
    const stage = await this.stageRepository.findOne({
      where: { id, deletedAt: null },
    });
    if (!stage) throw new NotFoundException('Stage not found');
    return stage;
  }

  create(dto: CreatePipelineStageDto, createdBy: string) {
    const stage = this.stageRepository.create({
      ...dto,
      createdBy,
      updatedBy: createdBy,
    });
    return this.stageRepository.save(stage);
  }

  async update(id: string, dto: Partial<CreatePipelineStageDto>, updatedBy: string) {
    await this.findOne(id);
    await this.stageRepository.update(id, { ...dto, updatedBy });
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.stageRepository.softDelete(id);
    return { deleted: true };
  }
}