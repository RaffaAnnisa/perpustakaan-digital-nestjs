import { Controller, Get, Post, Param, Body, ParseIntPipe } from '@nestjs/common';
import { BooksService } from './books.service.js';
import type { Book } from './books.service.js';

/**
 * BooksController: menangani routing HTTP untuk /books.
 */
@Controller('books')
export class BooksController {
  // Dependency Injection: NestJS menyuntik instance BooksService
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Book {
    return this.booksService.findOne(id);
  }

  @Post()
  create(@Body() data: Omit<Book, 'id'>): Book {
    return this.booksService.create(data);
  }
}