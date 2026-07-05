import { Injectable } from '@nestjs/common';
import { BooksService } from '../books/books.service';

@Injectable()
export class StatsService {
  constructor(private readonly booksService: BooksService) {}

  getStats() {
    const totalBooks = this.booksService.findAll().length;
    return {
      totalBooks,
    };
  }
}
