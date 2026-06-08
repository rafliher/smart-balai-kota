import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { SuratService } from './surat.service';
import {
  CreateSuratDto,
  ListSuratQuery,
  TransitionSuratDto,
  UpdateSuratDto,
} from './dto/surat.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { SessionUser } from '@sbk/shared-types';

@ApiBearerAuth()
@ApiTags('surat')
@Controller('surat')
export class SuratController {
  constructor(private readonly svc: SuratService) {}

  @Get()
  list(@Query() q: ListSuratQuery) {
    return this.svc.list(q);
  }

  @Get('dashboard')
  dashboard() {
    return this.svc.dashboard();
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.svc.get(id);
  }

  @Post()
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA', 'OPERATOR_PIMPINAN')
  create(@CurrentUser() u: SessionUser, @Body() dto: CreateSuratDto) {
    return this.svc.create(u, dto);
  }

  @Patch(':id')
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA', 'OPERATOR_PIMPINAN')
  update(@Param('id') id: string, @Body() dto: UpdateSuratDto) {
    return this.svc.update(id, dto);
  }

  @Post(':id/transition')
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA', 'OPERATOR_PIMPINAN')
  transition(
    @CurrentUser() u: SessionUser,
    @Param('id') id: string,
    @Body() dto: TransitionSuratDto,
  ) {
    return this.svc.transition(u, id, dto);
  }
}
