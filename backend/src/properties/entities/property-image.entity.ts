import { Entity, Column, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Property } from './property.entity';

@Entity('property_images')
export class PropertyImage extends BaseEntity {
  @Column({ name: 'property_id', type: 'varchar', length: 255 })
  propertyId: string;

  @Column({ name: 'url', type: 'text' })
  url: string;

  @Column({ name: 'minio_key', type: 'text', nullable: true })
  minioKey: string | null;

  @Column({ name: 'is_primary', type: 'boolean', default: false })
  isPrimary: boolean;

  @Column({ name: 'sort_order', type: 'int', default: 0 })
  sortOrder: number;

  @ManyToOne(() => Property, (p) => p.images)
  property: Property;
}