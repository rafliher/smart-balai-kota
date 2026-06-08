import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { KegiatanService } from './kegiatan.service';
import { CreateKegiatanDto, SetTimDto, UpdateKegiatanStatusDto } from './dto';
import { Roles } from '../common/decorators/roles.decorator';

@ApiBearerAuth()
@ApiTags('protokol')
@Controller('protokol/kegiatan')
export class KegiatanController {
  constructor(private readonly svc: KegiatanService) {}

  @Get() list() { return this.svc.list(); }
  @Get('dashboard') dashboard() { return this.svc.dashboard(); }
  @Get(':id') get(@Param('id') id: string) { return this.svc.get(id); }

  @Post()
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA', 'PROTOKOL')
  create(@Body() dto: CreateKegiatanDto) { return this.svc.create(dto); }

  @Patch(':id/status')
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA', 'PROTOKOL')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateKegiatanStatusDto) {
    return this.svc.updateStatus(id, dto);
  }

  @Post(':id/tim')
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA', 'PROTOKOL')
  setTim(@Param('id') id: string, @Body() dto: SetTimDto) {
    return this.svc.setTim(id, dto);
  }
}
