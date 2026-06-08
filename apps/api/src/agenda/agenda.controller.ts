import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AgendaService } from './agenda.service';
import { AddReminderDto, CreateAgendaDto, UpdateAgendaStatusDto } from './dto';
import { Roles } from '../common/decorators/roles.decorator';
import type { PimpinanTarget } from '@sbk/shared-types';

@ApiBearerAuth()
@ApiTags('agenda')
@Controller('agenda')
export class AgendaController {
  constructor(private readonly svc: AgendaService) {}

  @Get()
  list(
    @Query('pimpinan') pimpinan?: PimpinanTarget,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.svc.list(pimpinan, from, to);
  }

  @Get('dashboard') dashboard() { return this.svc.dashboard(); }
  @Get(':id') get(@Param('id') id: string) { return this.svc.get(id); }

  @Post()
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA', 'OPERATOR_PIMPINAN')
  create(@Body() dto: CreateAgendaDto) {
    return this.svc.create(dto);
  }

  @Patch(':id/status')
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA', 'OPERATOR_PIMPINAN', 'PIMPINAN')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateAgendaStatusDto) {
    return this.svc.updateStatus(id, dto);
  }

  @Post(':id/reminders')
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA', 'OPERATOR_PIMPINAN')
  addReminder(@Param('id') id: string, @Body() dto: AddReminderDto) {
    return this.svc.addReminder(id, dto);
  }
}
