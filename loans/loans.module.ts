import { Module } from '@nestjs/common';
import { LoansService } from './loans.service';
import { LoansController } from './loans.controller';
import { UsersModule } from '../users/users.module';
import { BooksModule } from '../books/books.module';

@Module({
  imports: [UsersModule, BooksModule],
  providers: [LoansService],
  controllers: [LoansController]
})
export class LoansModule {}
