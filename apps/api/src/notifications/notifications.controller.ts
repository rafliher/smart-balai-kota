import { Controller, Get, Param, Patch } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { NotificationsService } from './notifications.service';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { SessionUser } from '@sbk/shared-types';

@ApiBearerAuth()
@ApiTags('notifications')
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly svc: NotificationsService) {}

  @Get()
  list(@CurrentUser() u: SessionUser) {
    return this.svc.listForUser(u.id);
  }

  @Patch(':id/read')
  markRead(@CurrentUser() u: SessionUser, @Param('id') id: string) {
    return this.svc.markRead(u.id, id);
  }

  @Patch('read-all')
  markAllRead(@CurrentUser() u: SessionUser) {
    return this.svc.markAllRead(u.id);
  }
}
