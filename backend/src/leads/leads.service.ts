import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Lead } from './entities/lead.entity';
import { LeadActivity } from './entities/lead-activity.entity';
import { CreateLeadDto, UpdateLeadDto, LeadQueryDto } from './dto/lead.dto';

@Injectable()
export class LeadsService {
  constructor(
    @InjectRepository(Lead)
    private leadRepository: Repository<Lead>,
    @InjectRepository(LeadActivity)
    private activityRepository: Repository<LeadActivity>,
  ) {}

  async findAll(query: LeadQueryDto) {
    const qb = this.leadRepository.createQueryBuilder('l')
      .where('l.deletedAt IS NULL')
      .leftJoinAndSelect('l.activities', 'acts');

    if (query.stage) qb.andWhere('l.stage = :stage', { stage: query.stage });
    if (query.status) qb.andWhere('l.status = :status', { status: query.status });
    if (query.source) qb.andWhere('l.source = :source', { source: query.source });
    if (query.assignedAgentId)
      qb.andWhere('l.assignedAgentId = :aid', { aid: query.assignedAgentId });
    if (query.score) qb.andWhere('l.score = :score', { score: query.score });

    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    qb.skip((page - 1) * limit).take(limit);
    qb.orderBy('l.createdAt', 'DESC');

    const [data, total] = await qb.getManyAndCount();
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string) {
    const lead = await this.leadRepository.findOne({
      where: { id, deletedAt: null },
      relations: ['activities'],
    });
    if (!lead) throw new NotFoundException('Lead not found');
    return lead;
  }

  async create(dto: CreateLeadDto, createdBy: string) {
    const lead = this.leadRepository.create({
      ...dto,
      createdBy,
      updatedBy: createdBy,
    });
    return this.leadRepository.save(lead);
  }

  async update(id: string, dto: UpdateLeadDto, updatedBy: string) {
    await this.findOne(id);
    await this.leadRepository.update(id, { ...dto, updatedBy });
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.leadRepository.softDelete(id);
    return { deleted: true };
  }

  async addActivity(
    leadId: string,
    type: string,
    content: string,
    userId: string,
  ) {
    const activity = this.activityRepository.create({
      leadId,
      type,
      content,
      userId,
    });
    return this.activityRepository.save(activity);
  }
}