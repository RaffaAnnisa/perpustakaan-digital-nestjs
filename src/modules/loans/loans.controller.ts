import { Controller, Get, Post, Param, Body, ParseIntPipe } from '@nestjs/common';
import { LoansService } from './loans.service.js';
import type { Loan } from './loans.service.js';

/**
 * LoansController: menangani routing HTTP untuk /loans.
 */
@Controller('loans')
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Get()
  findAll(): Loan[] {
    return this.loansService.findAll();
  }

  /** Pinjaman aktif satu member: GET /loans/member/:memberId/active */
  @Get('member/:memberId/active')
  findActiveByMember(@Param('memberId', ParseIntPipe) memberId: number): Loan[] {
    return this.loansService.findActiveByMember(memberId);
  }

  @Post()
  create(@Body() data: { bookId: number; memberId: number }): Loan {
    return this.loansService.create(data);
  }

  /** Mengembalikan buku: POST /loans/:id/return */
  @Post(':id/return')
  returnBook(@Param('id', ParseIntPipe) id: number): Loan {
    return this.loansService.returnBook(id);
  }
}