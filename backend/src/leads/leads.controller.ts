import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  Query,
  UseGuards,
  Request,
  Body as BodyParam,
} from '@nestjs/common';
import { LeadsService } from './leads.service';
import { CreateLeadDto, UpdateLeadDto, LeadQueryDto } from './dto/lead.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { Public } from '../common/decorators/public.decorator';
import { UserRole } from '../common/guards/roles.guard';

@Controller('leads')
export class LeadsController {
  constructor(private leadsService: LeadsService) {}

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('super-admin', 'broker', 'agent')
  findAll(@Query() query: LeadQueryDto) {
    return this.leadsService.findAll(query);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('super-admin', 'broker', 'agent')
  findOne(@Param('id') id: string) {
    return this.leadsService.findOne(id);
  }

  @Post()
  @Public()
  create(@Body() dto: CreateLeadDto, @Request() req: any) {
    return this.leadsService.create({
      ...dto,
      tenantId: dto.tenantId ?? req.user?.tenantId ?? 'demo-tenant',
    }, req.user?.id ?? 'system');
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('super-admin', 'broker', 'agent')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateLeadDto,
    @Body('updatedBy') updatedBy: string,
  ) {
    return this.leadsService.update(id, dto, updatedBy);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('super-admin', 'broker')
  remove(@Param('id') id: string) {
    return this.leadsService.remove(id);
  }

  @Post(':id/activities')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('super-admin', 'broker', 'agent')
  addActivity(
    @Param('id') leadId: string,
    @Body() dto: { type: string; content: string },
    @Body('userId') userId: string,
  ) {
    return this.leadsService.addActivity(leadId, dto.type, dto.content, userId);
  }
}