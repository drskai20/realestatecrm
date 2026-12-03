import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { UserRole } from '../common/guards/roles.guard';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  @Roles('super-admin', 'broker')
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @Roles('super-admin', 'broker', 'agent')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Post()
  @Roles('super-admin', 'broker')
  create(@Body() dto: CreateUserDto, @Body('createdBy') createdBy: string) {
    return this.usersService.create(dto, createdBy);
  }

  @Patch(':id')
  @Roles('super-admin', 'broker', 'agent')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateUserDto,
    @Body('updatedBy') updatedBy: string,
  ) {
    return this.usersService.update(id, dto, updatedBy);
  }

  @Delete(':id')
  @Roles('super-admin', 'broker')
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}