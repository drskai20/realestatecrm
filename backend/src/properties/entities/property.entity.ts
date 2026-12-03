import { Entity, Column, Index, OneToMany } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { PropertyImage } from './property-image.entity';

@Entity('properties')
export class Property extends BaseEntity {
  @Column({ name: 'tenant_id', type: 'varchar', length: 255 })
  tenantId: string;

  @Column({ name: 'owner_id', type: 'varchar', length: 255 })
  ownerId: string;

  @Column({ name: 'title', type: 'varchar', length: 255 })
  title: string;

  @Column({ name: 'description', type: 'text' })
  description: string;

  @Column({
    name: 'property_type',
    type: 'varchar',
    length: 50,
  })
  propertyType: string; // sale, rent, pg, commercial, plot

  @Column({ name: 'status', type: 'varchar', length: 50, default: 'active' })
  status: string; // active, sold, rented, draft, archived

  @Column({ name: 'price', type: 'numeric' })
  price: number;

  @Column({ name: 'currency', type: 'varchar', length: 10, default: 'INR' })
  currency: string;

  @Column({ name: 'area_sqft', type: 'numeric', nullable: true })
  areaSqft: number | null;

  @Column({ name: 'bhk', type: 'int', nullable: true })
  bhk: number | null;

  @Column({ name: 'bathrooms', type: 'int', nullable: true })
  bathrooms: number | null;

  @Column({ name: 'furnishing', type: 'varchar', length: 50, nullable: true })
  furnishing: string | null;

  @Column({ name: 'address', type: 'varchar', length: 500 })
  address: string;

  @Column({ name: 'city', type: 'varchar', length: 100 })
  city: string;

  @Column({ name: 'state', type: 'varchar', length: 100 })
  state: string;

  @Column({ name: 'pincode', type: 'varchar', length: 20 })
  pincode: string;

  @Column({ name: 'country', type: 'varchar', length: 100, default: 'India' })
  country: string;

  @Column({ name: 'latitude', type: 'double precision', nullable: true })
  latitude: number | null;

  @Column({ name: 'longitude', type: 'double precision', nullable: true })
  longitude: number | null;

  @Column({ name: 'rera_id', type: 'varchar', length: 100, nullable: true })
  reraId: string | null;

  @Column({ name: 'mls_id', type: 'varchar', length: 100, nullable: true })
  mlsId: string | null;

  @Column({ name: 'amenities', type: 'text', default: '[]' })
  amenities: string;

  @Column({ name: 'featured', type: 'boolean', default: false })
  featured: boolean;

  @Column({ name: 'availability_date', type: 'date', nullable: true })
  availabilityDate: Date | null;

  @OneToMany(() => PropertyImage, (img) => img.property)
  images: PropertyImage[];
}