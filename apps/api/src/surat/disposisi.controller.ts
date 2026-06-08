import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { DisposisiService } from './disposisi.service';
import { CreateDisposisiDto, UpdateDisposisiStatusDto } from './dto/disposisi.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { SessionUser } from '@sbk/shared-types';

@ApiBearerAuth()
@ApiTags('surat')
@Controller('disposisi')
export class DisposisiController {
  constructor(private readonly svc: DisposisiService) {}

  @Get()
  list(@Query('suratId') suratId: string) {
    return this.svc.list(suratId);
  }

  @Post()
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA', 'OPERATOR_PIMPINAN', 'PIMPINAN')
  create(@CurrentUser() u: SessionUser, @Body() dto: CreateDisposisiDto) {
    return this.svc.create(u, dto);
  }

  @Patch(':id/status')
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA', 'OPERATOR_PIMPINAN', 'PIMPINAN', 'PROTOKOL')
  updateStatus(
    @CurrentUser() u: SessionUser,
    @Param('id') id: string,
    @Body() dto: UpdateDisposisiStatusDto,
  ) {
    return this.svc.updateStatus(u, id, dto);
  }
}
