import { Injectable, NotFoundException } from '@nestjs/common';

/**
 * Kontrak data Anggota perpustakaan.
 */
export interface Member {
  id: number;
  name: string;
  email: string;
  memberType: string; // contoh: 'mahasiswa', 'dosen', 'umum'
}

/**
 * MembersService: business logic untuk data anggota (in-memory).
 * Di-export oleh MembersModule agar dapat dipakai LoansModule.
 */
@Injectable()
export class MembersService {
  // private: hanya bisa diakses lewat method service (enkapsulasi)
  private members: Member[] = [
    { id: 1, name: 'Andi Wijaya', email: 'andi@example.com', memberType: 'mahasiswa' },
    { id: 2, name: 'Siti Rahma', email: 'siti@example.com', memberType: 'dosen' },
  ];

  /** Mengambil semua anggota. */
  findAll(): Member[] {
    return this.members;
  }

  /** Mengambil satu anggota; melempar 404 jika tidak ada. */
  findOne(id: number): Member {
    const member = this.members.find((m) => m.id === id);
    if (!member) {
      throw new NotFoundException(`Member dengan id ${id} tidak ditemukan`);
    }
    return member;
  }

  /** Menambah anggota baru. */
  create(data: Omit<Member, 'id'>): Member {
    const newMember: Member = { id: this.members.length + 1, ...data };
    this.members.push(newMember);
    return newMember;
  }
}