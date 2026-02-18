import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Message, Prisma } from '@prisma/client';
import { Subject } from 'rxjs';

@Injectable()
export class MessagesService {
  /** Stream of message IDs to process for analysis (for charts/analytics). */
  private readonly analysisQueue$ = new Subject<string>();

  constructor(private readonly prisma: PrismaService) {
    // Placeholder: simulate async analysis (e.g. for charts). Replace with real worker.
    this.analysisQueue$.subscribe((messageId) => {
      setImmediate(() => {
        // Simulate async processing; in production update analysisStatus + metadata
        void this.prisma.message
          .update({
            where: { id: messageId },
            data: { analysisStatus: 'COMPLETED' },
          })
          .catch(() =>
            this.prisma.message.update({
              where: { id: messageId },
              data: { analysisStatus: 'FAILED' },
            }),
          );
      });
    });
  }

  create(data: Prisma.MessageCreateInput): Promise<Message> {
    return this.prisma.message.create({ data });
  }

  async createAndQueueForAnalysis(data: Prisma.MessageCreateInput): Promise<Message> {
    const message = await this.prisma.message.create({
      data,
      include: { sender: true, chat: true },
    });
    this.analysisQueue$.next(message.id);
    return message;
  }

  findAll(args?: Prisma.MessageFindManyArgs): Promise<Message[]> {
    return this.prisma.message.findMany(args);
  }

  findOne(id: string): Promise<Message | null> {
    return this.prisma.message.findUnique({
      where: { id },
      include: { sender: true, chat: true },
    });
  }

  findByChatId(chatId: string, args?: { take?: number; skip?: number; cursor?: { id: string } }) {
    return this.prisma.message.findMany({
      where: { chatId },
      orderBy: { createdAt: 'desc' },
      include: { sender: true },
      ...args,
    });
  }

  update(id: string, data: Prisma.MessageUpdateInput): Promise<Message> {
    return this.prisma.message.update({ where: { id }, data });
  }

  remove(id: string): Promise<Message> {
    return this.prisma.message.delete({ where: { id } });
  }

  /**
   * Placeholder: process a message for analysis (e.g. charts, NLP).
   * Uses RxJS Subject to simulate async processing; in production you would
   * run real analysis and update analysisStatus + metadata.
   */
  processMessageForAnalysis(messageId: string): void {
    this.analysisQueue$.next(messageId);
  }

  /** Subscribe to the analysis queue (for workers or in-process handlers). */
  getAnalysisQueue(): Subject<string> {
    return this.analysisQueue$;
  }
}
