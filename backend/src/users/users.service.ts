import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from './entities/user.entity';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  findAll() {
    return this.userRepository.find({ where: { deletedAt: null } });
  }

  async findOne(id: string) {
    const user = await this.userRepository.findOne({
      where: { id, deletedAt: null },
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  findByEmail(email: string) {
    return this.userRepository.findOne({
      where: { email },
      select: ['id', 'email', 'passwordHash', 'firstName', 'lastName', 'phone', 'role', 'tenantId', 'isActive'],
    });
  }

  async create(dto: CreateUserDto, createdBy: string) {
    const passwordHash = await bcrypt.hash(dto.password, 10);
    const { password, ...rest } = dto;
    const user = this.userRepository.create({
      ...rest,
      passwordHash,
      createdBy,
      updatedBy: createdBy,
    });
    return this.userRepository.save(user);
  }

  async update(id: string, dto: UpdateUserDto, updatedBy: string) {
    await this.findOne(id);
    await this.userRepository.update(id, { ...dto, updatedBy });
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.userRepository.softDelete(id);
    return { deleted: true };
  }
}