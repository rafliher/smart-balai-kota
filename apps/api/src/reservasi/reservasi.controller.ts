import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ReservasiService } from './reservasi.service';
import { CreateReservasiDto, DecideReservasiDto } from './dto';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { SessionUser } from '@sbk/shared-types';
import { ReservasiStatus } from '@prisma/client';

@ApiBearerAuth()
@ApiTags('reservasi')
@Controller('reservasi')
export class ReservasiController {
  constructor(private readonly svc: ReservasiService) {}

  @Get()
  list(
    @Query('ruanganId') ruanganId?: string,
    @Query('status') status?: ReservasiStatus,
    @Query('tanggal') tanggal?: string,
  ) {
    return this.svc.list({ ruanganId, status, tanggal });
  }

  @Get('calendar')
  calendar(
    @Query('start') start: string,
    @Query('end') end: string,
    @Query('ruanganId') ruanganId?: string,
  ) {
    return this.svc.calendar(start, end, ruanganId);
  }

  @Get('dashboard')
  dashboard() {
    return this.svc.dashboard();
  }

  @Post()
  create(@CurrentUser() u: SessionUser, @Body() dto: CreateReservasiDto) {
    return this.svc.create(u, dto);
  }

  @Post(':id/decide')
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA')
  decide(@CurrentUser() u: SessionUser, @Param('id') id: string, @Body() dto: DecideReservasiDto) {
    return this.svc.decide(u, id, dto);
  }
}
