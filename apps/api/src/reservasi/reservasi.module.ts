import { Module } from '@nestjs/common';
import { RuanganController } from './ruangan.controller';
import { RuanganService } from './ruangan.service';
import { ReservasiController } from './reservasi.controller';
import { ReservasiService } from './reservasi.service';

@Module({
  controllers: [RuanganController, ReservasiController],
  providers: [RuanganService, ReservasiService],
  exports: [RuanganService, ReservasiService],
})
export class ReservasiModule {}
