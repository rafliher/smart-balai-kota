import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ChecklistService } from './checklist.service';
import { CreateChecklistDto, UpdateChecklistDto } from './dto';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { SessionUser } from '@sbk/shared-types';

@ApiBearerAuth()
@ApiTags('protokol')
@Controller('protokol/kegiatan/:kegiatanId/checklist')
export class ChecklistController {
  constructor(private readonly svc: ChecklistService) {}

  @Get()
  list(@Param('kegiatanId') kegiatanId: string) {
    return this.svc.list(kegiatanId);
  }

  @Post()
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA', 'PROTOKOL')
  create(@Param('kegiatanId') kegiatanId: string, @Body() dto: CreateChecklistDto) {
    return this.svc.create(kegiatanId, dto);
  }

  @Patch(':id')
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA', 'PROTOKOL')
  update(@CurrentUser() u: SessionUser, @Param('id') id: string, @Body() dto: UpdateChecklistDto) {
    return this.svc.update(u, id, dto);
  }

  @Delete(':id')
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA', 'PROTOKOL')
  remove(@Param('id') id: string) {
    return this.svc.remove(id);
  }
}
