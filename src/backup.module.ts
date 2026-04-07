import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { BackupService } from './backup.service';
import { BackupController } from './backup.controller';

@Module({
  imports: [
    ScheduleModule.forRoot(), // Habilita los Crons
  ],
  providers: [BackupService],
  controllers: [BackupController],
})
export class BackupModule {}
