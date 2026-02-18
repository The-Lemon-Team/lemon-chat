import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Chat, Prisma } from '@prisma/client';

@Injectable()
export class ChatsService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: Prisma.ChatCreateInput): Promise<Chat> {
    return this.prisma.chat.create({ data });
  }

  findAll(args?: Prisma.ChatFindManyArgs): Promise<Chat[]> {
    return this.prisma.chat.findMany(args);
  }

  findOne(id: string): Promise<Chat | null> {
    return this.prisma.chat.findUnique({
      where: { id },
      include: { messages: { take: 1, orderBy: { createdAt: 'desc' } } },
    });
  }

  update(id: string, data: Prisma.ChatUpdateInput): Promise<Chat> {
    return this.prisma.chat.update({ where: { id }, data });
  }

  remove(id: string): Promise<Chat> {
    return this.prisma.chat.delete({ where: { id } });
  }
}
