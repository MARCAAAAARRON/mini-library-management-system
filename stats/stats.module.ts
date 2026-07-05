import { Module } from '@nestjs/common';
import { StatsService } from './stats.service';
import { StatsController } from './stats.controller';
import { BooksModule } from '../books/books.module';

@Module({
  imports: [BooksModule],
  providers: [StatsService],
  controllers: [StatsController],
  exports: [StatsService]
})
export class StatsModule {}
