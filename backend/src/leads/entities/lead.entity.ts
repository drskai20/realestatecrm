import { Entity, Column, Index, OneToMany } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { LeadActivity } from './lead-activity.entity';

@Entity('leads')
export class Lead extends BaseEntity {
  @Column({ name: 'tenant_id', type: 'varchar', length: 255 })
  tenantId: string;

  @Column({ name: 'name', type: 'varchar', length: 255 })
  name: string;

  @Column({ name: 'phone', type: 'varchar', length: 50 })
  phone: string;

  @Column({ name: 'whatsapp_phone', type: 'varchar', length: 50, nullable: true })
  whatsappPhone: string | null;

  @Column({ name: 'email', type: 'varchar', length: 255, nullable: true })
  email: string | null;

  @Column({ name: 'source', type: 'varchar', length: 100 })
  source: string; // website, whatsapp, phone, walk-in, mls, referral

  @Column({ name: 'budget_min', type: 'numeric', nullable: true })
  budgetMin: number | null;

  @Column({ name: 'budget_max', type: 'numeric', nullable: true })
  budgetMax: number | null;

  @Column({ name: 'requirement', type: 'text', nullable: true })
  requirement: string | null;

  @Column({ name: 'assigned_agent_id', type: 'varchar', length: 255, nullable: true })
  assignedAgentId: string | null;

  @Column({ name: 'stage', type: 'varchar', length: 50, default: 'new' })
  stage: string; // new, contacted, site-visit, negotiation, closed-won, closed-lost

  @Column({ name: 'status', type: 'varchar', length: 50, default: 'open' })
  status: string; // open, converted, dead

  @Column({ name: 'score', type: 'varchar', length: 20, default: 'warm' })
  score: string; // hot, warm, cold

  @OneToMany(() => LeadActivity, (activity) => activity.lead)
  activities: LeadActivity[];

  @Index()
  @Column({ name: 'created_at', type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}