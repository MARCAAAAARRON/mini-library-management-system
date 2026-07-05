import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { BooksModule } from './books/books.module';
import { StatsModule } from './stats/stats.module';
import { LoansModule } from './loans/loans.module';


@Module({
  imports: [UsersModule, BooksModule, StatsModule, LoansModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
