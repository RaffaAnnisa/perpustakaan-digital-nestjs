import { Controller, Get, Post, Body } from '@nestjs/common';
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

  @Post()
  create(@Body() data: { bookId: number; memberId: number }): Loan {
    return this.loansService.create(data);
  }
}