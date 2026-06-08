import { Module } from '@nestjs/common';
import { KegiatanController } from './kegiatan.controller';
import { KegiatanService } from './kegiatan.service';
import { ChecklistController } from './checklist.controller';
import { ChecklistService } from './checklist.service';

@Module({
  controllers: [KegiatanController, ChecklistController],
  providers: [KegiatanService, ChecklistService],
  exports: [KegiatanService],
})
export class ProtokolModule {}
