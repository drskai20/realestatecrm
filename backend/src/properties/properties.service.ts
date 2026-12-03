import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Property } from './entities/property.entity';
import { PropertyImage } from './entities/property-image.entity';
import { CreatePropertyDto, UpdatePropertyDto, PropertyQueryDto } from './dto/property.dto';

@Injectable()
export class PropertiesService {
  constructor(
    @InjectRepository(Property)
    private propertyRepository: Repository<Property>,
    @InjectRepository(PropertyImage)
    private imageRepository: Repository<PropertyImage>,
  ) {}

  async findAll(query: PropertyQueryDto) {
    const qb = this.propertyRepository.createQueryBuilder('p')
      .where('p.deletedAt IS NULL')
      .leftJoinAndSelect('p.images', 'img');

    if (query.city) qb.andWhere('p.city LIKE :city', { city: `%${query.city}%` });
    if (query.state) qb.andWhere('p.state LIKE :state', { state: `%${query.state}%` });
    if (query.propertyType) qb.andWhere('p.propertyType = :type', { type: query.propertyType });
    if (query.status) qb.andWhere('p.status = :status', { status: query.status });
    if (query.bhk) qb.andWhere('p.bhk = :bhk', { bhk: query.bhk });
    if (query.priceMin) qb.andWhere('p.price >= :min', { min: query.priceMin });
    if (query.priceMax) qb.andWhere('p.price <= :max', { max: query.priceMax });
    if (query.furnishing) qb.andWhere('p.furnishing = :furnishing', { furnishing: query.furnishing });
    if (query.featured) qb.andWhere('p.featured = :featured', { featured: query.featured });

    // Geo radius search (PostGIS)
    if (query.lat && query.lng && query.radiusKm) {
      qb.andWhere(
        `ST_DWithin(p.location::geography, ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography, :radius)`,
        { lng: query.lng, lat: query.lat, radius: query.radiusKm * 1000 },
      );
    }

    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    qb.skip((page - 1) * limit).take(limit);
    qb.orderBy('p.createdAt', 'DESC');

    const [data, total] = await qb.getManyAndCount();
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string) {
    const prop = await this.propertyRepository.findOne({
      where: { id, deletedAt: null },
      relations: ['images'],
    });
    if (!prop) throw new NotFoundException('Property not found');
    return prop;
  }

  async create(dto: CreatePropertyDto, createdBy: string) {
    const imagesData = dto.images ?? [];
    const { images: _, amenities, ...propertyData } = dto;
    const property = this.propertyRepository.create({
      ...propertyData,
      amenities: JSON.stringify(amenities ?? []),
      createdBy,
      updatedBy: createdBy,
    });
    const saved = await this.propertyRepository.save(property);
    const savedId = (saved as any).id ?? (Array.isArray(saved) ? saved[0]?.id : saved?.id);

    const imageEntities = imagesData.map((url, idx) =>
      this.imageRepository.create({
        propertyId: savedId,
        url,
        isPrimary: idx === 0,
        sortOrder: idx,
      }),
    );
    await this.imageRepository.save(imageEntities);

    return this.findOne(savedId);
  }

  async update(id: string, dto: UpdatePropertyDto, updatedBy: string) {
    await this.findOne(id);
    const { images: _, amenities, ...propertyData } = dto;
    const updateData: any = { ...propertyData, updatedBy };
    if (amenities !== undefined) {
      updateData.amenities = JSON.stringify(amenities);
    }
    await this.propertyRepository.update(id, updateData);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.propertyRepository.softDelete(id);
    return { deleted: true };
  }
}