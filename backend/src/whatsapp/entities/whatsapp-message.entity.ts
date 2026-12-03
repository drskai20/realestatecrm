import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';

@Entity('whatsapp_messages')
export class WhatsappMessage extends BaseEntity {
  @Column({ name: 'lead_id', type: 'varchar', length: 255, nullable: true })
  leadId: string | null;

  @Column({ name: 'direction', type: 'varchar', length: 10 })
  direction: string; // inbound, outbound

  @Column({ name: 'message', type: 'text' })
  message: string;

  @Column({ name: 'template_id', type: 'varchar', length: 100, nullable: true })
  templateId: string | null;

  @Column({ name: 'status', type: 'varchar', length: 50 })
  status: string; // sent, delivered, read, failed
}