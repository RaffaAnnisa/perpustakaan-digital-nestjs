import { BadRequestException, Injectable, Logger, NotFoundException } from '@nestjs/common';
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

/** Batas maksimal buku yang boleh dipinjam satu member sekaligus. */
const MAX_ACTIVE_LOANS = 3;

/**
 * LoansService: business logic peminjaman.
 * Memakai BooksService dan MembersService lewat Dependency Injection
 * (service diekspor oleh modul masing-masing), BUKAN dengan `new`.
 */
@Injectable()
export class LoansService {
  // Logger bawaan NestJS untuk mencatat aktivitas penting
  private readonly logger = new Logger(LoansService.name);
  private loans: Loan[] = [];

  constructor(
    private readonly booksService: BooksService,
    private readonly membersService: MembersService,
  ) {}

  /** Mengambil semua peminjaman. */
  findAll(): Loan[] {
    return this.loans;
  }

  /** Mengambil peminjaman yang masih aktif (belum dikembalikan) milik satu member. */
  findActiveByMember(memberId: number): Loan[] {
    // findOne melempar 404 jika member tidak ada
    this.membersService.findOne(memberId);
    return this.loans.filter((l) => l.memberId === memberId && l.returnDate === null);
  }

  /** Membuat peminjaman baru dengan validasi member, buku, stok, dan batas pinjam. */
  create(data: { bookId: number; memberId: number }): Loan {
    // findOne melempar 404 otomatis jika member/buku tidak ada
    this.membersService.findOne(data.memberId);
    const book = this.booksService.findOne(data.bookId);

    if (book.stock <= 0) {
      throw new BadRequestException(`Stok buku "${book.title}" habis`);
    }

    const activeCount = this.loans.filter(
      (l) => l.memberId === data.memberId && l.returnDate === null,
    ).length;
    if (activeCount >= MAX_ACTIVE_LOANS) {
      throw new BadRequestException(
        `Member sudah meminjam ${MAX_ACTIVE_LOANS} buku, batas maksimal tercapai`,
      );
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
    this.logger.log(`Member ${data.memberId} meminjam buku ${data.bookId} (loan #${loan.id})`);
    return loan;
  }

  /** Mengembalikan buku: mengisi returnDate dan menambah stok kembali. */
  returnBook(id: number): Loan {
    const loan = this.loans.find((l) => l.id === id);
    if (!loan) {
      throw new NotFoundException(`Loan dengan id ${id} tidak ditemukan`);
    }
    if (loan.returnDate !== null) {
      throw new BadRequestException(`Loan dengan id ${id} sudah dikembalikan`);
    }

    loan.returnDate = new Date().toISOString();
    this.booksService.increaseStock(loan.bookId);
    this.logger.log(`Loan #${loan.id} dikembalikan (buku ${loan.bookId})`);
    return loan;
  }
}