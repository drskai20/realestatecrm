import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tenant } from './entities/tenant.entity';
import { CreateTenantDto, UpdateTenantDto } from './dto/tenant.dto';

@Injectable()
export class TenantsService {
  constructor(
    @InjectRepository(Tenant)
    private tenantRepository: Repository<Tenant>,
  ) {}

  findAll() {
    return this.tenantRepository.find({ where: { deletedAt: null } });
  }

  async findOne(id: string) {
    const tenant = await this.tenantRepository.findOne({
      where: { id, deletedAt: null },
    });
    if (!tenant) throw new NotFoundException('Tenant not found');
    return tenant;
  }

  create(dto: CreateTenantDto, createdBy: string) {
    const tenant = this.tenantRepository.create({
      ...dto,
      createdBy,
      updatedBy: createdBy,
    });
    return this.tenantRepository.save(tenant);
  }

  async update(id: string, dto: UpdateTenantDto, updatedBy: string) {
    await this.findOne(id);
    await this.tenantRepository.update(id, { ...dto, updatedBy });
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.tenantRepository.softDelete(id);
    return { deleted: true };
  }
}