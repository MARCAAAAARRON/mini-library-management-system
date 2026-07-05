import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { BooksService } from '../books/books.service';

@Injectable()
export class LoansService {
  constructor(
    private readonly usersService: UsersService,
    private readonly booksService: BooksService,
  ) {}
  borrow(userId: number, bookId: number) {
    const user = this.usersService.findOne(userId);
    const book = this.booksService.findOne(bookId);

    if (!book.isAvailable) {
      throw new NotFoundException(
        `Book with id ${bookId} is not available for borrowing`,
      );
    }
    book.isAvailable = false;
    book.borrowedBy = userId;

    return book;
  }
  returnBook(userId: number, bookId: number) {
    const user = this.usersService.findOne(userId);
    const book = this.booksService.findOne(bookId);

    if (book.borrowedBy !== userId) {
      throw new BadRequestException(
        `Book with id ${bookId} was not borrowed by user with id ${userId}`,
      );
    }
    if (book.isAvailable) {
      throw new BadRequestException(
        `Book with id ${bookId} is already available`,
      );
    }
    book.isAvailable = true;
    book.borrowedBy = null;

    return book;
  }
}
