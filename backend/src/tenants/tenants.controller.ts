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
import { TenantsService } from './tenants.service';
import { CreateTenantDto, UpdateTenantDto } from './dto/tenant.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@Controller('tenants')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TenantsController {
  constructor(private tenantsService: TenantsService) {}

  @Get()
  @Roles('super-admin')
  findAll() {
    return this.tenantsService.findAll();
  }

  @Get(':id')
  @Roles('super-admin', 'broker')
  findOne(@Param('id') id: string) {
    return this.tenantsService.findOne(id);
  }

  @Post()
  @Roles('super-admin')
  create(@Body() dto: CreateTenantDto, @Body('createdBy') createdBy: string) {
    return this.tenantsService.create(dto, createdBy);
  }

  @Patch(':id')
  @Roles('super-admin')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateTenantDto,
    @Body('updatedBy') updatedBy: string,
  ) {
    return this.tenantsService.update(id, dto, updatedBy);
  }

  @Delete(':id')
  @Roles('super-admin')
  remove(@Param('id') id: string) {
    return this.tenantsService.remove(id);
  }
}