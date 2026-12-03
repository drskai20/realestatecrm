import { Entity, Column, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Lead } from './lead.entity';

@Entity('lead_activities')
export class LeadActivity extends BaseEntity {
  @Column({ name: 'lead_id', type: 'varchar', length: 255 })
  leadId: string;

  @Column({ name: 'type', type: 'varchar', length: 50 })
  type: string; // call, whatsapp, visit, note, email

  @Column({ name: 'content', type: 'text' })
  content: string;

  @Column({ name: 'user_id', type: 'varchar', length: 255 })
  userId: string;

  @ManyToOne(() => Lead, (lead) => lead.activities)
  lead: Lead;
}