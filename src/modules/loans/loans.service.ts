import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { BooksService } from '../books/books.service.js';
import { MembersService } from '../members/members.service.js';

/**
 * Kontrak data Peminjaman.
 */
export interface Loan {
  id: number;
  bookId: number;
  memberId: number;
  loanDate: string;
  returnDate: string | null; // null = belum dikembalikan
}

/**
 * LoansService: business logic peminjaman.
 * Memakai BooksService dan MembersService lewat Dependency Injection
 * (service diekspor oleh modul masing-masing), BUKAN dengan `new`.
 */
@Injectable()
export class LoansService {
  private loans: Loan[] = [];

  constructor(
    private readonly booksService: BooksService,
    private readonly membersService: MembersService,
  ) {}

  /** Mengambil semua peminjaman. */
  findAll(): Loan[] {
    return this.loans;
  }

  /** Membuat peminjaman baru dengan validasi member, buku, dan stok. */
  create(data: { bookId: number; memberId: number }): Loan {
    // findOne melempar 404 otomatis jika member/buku tidak ada
    this.membersService.findOne(data.memberId);
    const book = this.booksService.findOne(data.bookId);

    if (book.stock <= 0) {
      throw new BadRequestException(`Stok buku "${book.title}" habis`);
    }

    this.booksService.decreaseStock(data.bookId);

    const loan: Loan = {
      id: this.loans.length + 1,
      bookId: data.bookId,
      memberId: data.memberId,
      loanDate: new Date().toISOString(),
      returnDate: null,
    };
    this.loans.push(loan);
    return loan;
  }
}