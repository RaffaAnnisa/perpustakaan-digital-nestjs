import { Injectable, NotFoundException } from '@nestjs/common';

/**
 * Kontrak data Buku.
 */
export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  stock: number;
}

/**
 * BooksService: business logic untuk data buku (penyimpanan in-memory).
 * Service ini di-export oleh BooksModule agar dapat dipakai LoansModule.
 */
@Injectable()
export class BooksService {
  // private: hanya bisa diakses lewat method service (enkapsulasi)
  private books: Book[] = [
    { id: 1, title: 'Laskar Pelangi', author: 'Andrea Hirata', isbn: '978-979-3062-79-2', stock: 5 },
    { id: 2, title: 'Bumi Manusia', author: 'Pramoedya Ananta Toer', isbn: '978-979-97312-3-4', stock: 3 },
  ];

  /** Mengambil semua buku. */
  findAll(): Book[] {
    return this.books;
  }

  /** Mengambil satu buku; melempar 404 jika tidak ada. */
  findOne(id: number): Book {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException(`Book dengan id ${id} tidak ditemukan`);
    }
    return book;
  }

  /** Menambah buku baru. */
  create(data: Omit<Book, 'id'>): Book {
    const newBook: Book = { id: this.books.length + 1, ...data };
    this.books.push(newBook);
    return newBook;
  }

  /** Mengurangi stok buku (dipakai saat peminjaman). */
  decreaseStock(id: number): Book {
    const book = this.findOne(id);
    book.stock -= 1;
    return book;
  }

  /** Menambah stok buku (dipakai saat pengembalian). */
  increaseStock(id: number): Book {
    const book = this.findOne(id);
    book.stock += 1;
    return book;
  }
}