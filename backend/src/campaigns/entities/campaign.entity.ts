import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';

@Entity('campaigns')
export class Campaign extends BaseEntity {
  @Column({ name: 'tenant_id', type: 'varchar', length: 255 })
  tenantId: string;

  @Column({ name: 'name', type: 'varchar', length: 255 })
  name: string;

  @Column({ name: 'channel', type: 'varchar', length: 50 })
  channel: string; // whatsapp, email, sms

  @Column({ name: 'audience_filter', type: 'json', nullable: true })
  audienceFilter: any;

  @Column({ name: 'sent_count', type: 'int', default: 0 })
  sentCount: number;
}