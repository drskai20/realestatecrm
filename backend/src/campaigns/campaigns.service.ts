import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Campaign } from './entities/campaign.entity';
import { CreateCampaignDto } from './dto/campaign.dto';

@Injectable()
export class CampaignsService {
  constructor(
    @InjectRepository(Campaign)
    private campaignRepository: Repository<Campaign>,
  ) {}

  findAll() {
    return this.campaignRepository.find({ where: { deletedAt: null } });
  }

  async findOne(id: string) {
    const c = await this.campaignRepository.findOne({
      where: { id, deletedAt: null },
    });
    if (!c) throw new NotFoundException('Campaign not found');
    return c;
  }

  create(dto: CreateCampaignDto, createdBy: string) {
    const c = this.campaignRepository.create({
      ...dto,
      createdBy,
      updatedBy: createdBy,
    });
    return this.campaignRepository.save(c);
  }
}