import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';

@Entity('tenants')
export class Tenant extends BaseEntity {
  @Column({ name: 'name', type: 'varchar', length: 255 })
  name: string;

  @Column({ name: 'domain', type: 'varchar', length: 255, nullable: true })
  domain: string | null;

  @Column({ name: 'logo_url', type: 'text', nullable: true })
  logoUrl: string | null;

  @Column({ name: 'primary_color', type: 'varchar', length: 50, default: '#3b82f6' })
  primaryColor: string;

  @Column({ name: 'plan', type: 'varchar', length: 50, default: 'free' })
  plan: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;
}