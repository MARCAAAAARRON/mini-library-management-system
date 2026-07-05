import { Body, Controller, Post } from '@nestjs/common';
import { LoansService } from './loans.service';

@Controller('loans')
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Post('borrow')
  borrow(@Body() body :{userId: number, bookId: number}) {
    return this.loansService.borrow(body.userId, body.bookId);

  }
  @Post('return')
  returnBook(@Body() body :{userId: number, bookId: number}) {
    return this.loansService.returnBook(body.userId, body.bookId);

  }

}
