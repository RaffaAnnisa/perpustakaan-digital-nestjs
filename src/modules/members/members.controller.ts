import { Controller, Get, Post, Param, Body, ParseIntPipe } from '@nestjs/common';
import { MembersService } from './members.service.js';
import type { Member } from './members.service.js';

/**
 * MembersController: menangani routing HTTP untuk /members.
 */
@Controller('members')
export class MembersController {
  // Dependency Injection: NestJS menyuntik instance MembersService
  constructor(private readonly membersService: MembersService) {}

  @Get()
  findAll(): Member[] {
    return this.membersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Member {
    return this.membersService.findOne(id);
  }

  @Post()
  create(@Body() data: Omit<Member, 'id'>): Member {
    return this.membersService.create(data);
  }
}