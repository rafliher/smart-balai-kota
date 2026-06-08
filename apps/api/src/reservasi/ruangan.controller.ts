import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RuanganService } from './ruangan.service';
import { CreateRuanganDto, UpdateRuanganDto } from './dto';
import { Roles } from '../common/decorators/roles.decorator';

@ApiBearerAuth()
@ApiTags('reservasi')
@Controller('ruangan')
export class RuanganController {
  constructor(private readonly svc: RuanganService) {}

  @Get() list() { return this.svc.list(); }
  @Get(':id') get(@Param('id') id: string) { return this.svc.get(id); }

  @Post()
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA')
  create(@Body() dto: CreateRuanganDto) { return this.svc.create(dto); }

  @Patch(':id')
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA')
  update(@Param('id') id: string, @Body() dto: UpdateRuanganDto) { return this.svc.update(id, dto); }

  @Delete(':id')
  @Roles('SUPER_ADMIN')
  remove(@Param('id') id: string) { return this.svc.remove(id); }
}
