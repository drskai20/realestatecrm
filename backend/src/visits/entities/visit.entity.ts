import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';

@Entity('visits')
export class Visit extends BaseEntity {
  @Column({ name: 'tenant_id', type: 'varchar', length: 255 })
  tenantId: string;

  @Column({ name: 'lead_id', type: 'varchar', length: 255 })
  leadId: string;

  @Column({ name: 'property_id', type: 'varchar', length: 255 })
  propertyId: string;

  @Column({ name: 'agent_id', type: 'varchar', length: 255 })
  agentId: string;

  @Column({ name: 'scheduled_at', type: 'datetime' })
  scheduledAt: Date;

  @Column({ name: 'actual_at', type: 'datetime', nullable: true })
  actualAt: Date | null;

  @Column({ name: 'status', type: 'varchar', length: 50, default: 'scheduled' })
  status: string; // scheduled, completed, cancelled, no-show

  @Column({ name: 'feedback', type: 'text', nullable: true })
  feedback: string | null;
}