import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Visit } from './entities/visit.entity';
import { CreateVisitDto } from './dto/visit.dto';

@Injectable()
export class VisitsService {
  constructor(
    @InjectRepository(Visit)
    private visitRepository: Repository<Visit>,
  ) {}

  findAll() {
    return this.visitRepository.find({ where: { deletedAt: null } });
  }

  async findOne(id: string) {
    const v = await this.visitRepository.findOne({
      where: { id, deletedAt: null },
    });
    if (!v) throw new NotFoundException('Visit not found');
    return v;
  }

  create(dto: CreateVisitDto, createdBy: string) {
    const v = this.visitRepository.create({
      ...dto,
      createdBy,
      updatedBy: createdBy,
    });
    return this.visitRepository.save(v);
  }
}