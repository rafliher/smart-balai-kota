import { Module } from '@nestjs/common';
import { AgendaController } from './agenda.controller';
import { AgendaService } from './agenda.service';
import { AgendaSyncService } from './agenda-sync.service';
import { ReminderScheduler } from './reminder.scheduler';

@Module({
  controllers: [AgendaController],
  providers: [AgendaService, AgendaSyncService, ReminderScheduler],
  exports: [AgendaService],
})
export class AgendaModule {}
