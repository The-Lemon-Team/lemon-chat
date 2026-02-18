import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server } from 'socket.io';
import { MessagesService } from '../messages/messages.service';
import { Prisma } from '@prisma/client';

const CHAT_NAMESPACE = 'chat';

@WebSocketGateway({
  namespace: CHAT_NAMESPACE,
  cors: { origin: '*' },
})
export class ChatGateway {
  @WebSocketServer()
  server!: Server;

  constructor(private readonly messagesService: MessagesService) {}

  @SubscribeMessage('joinChat')
  handleJoinChat(
    @MessageBody() payload: { chatId: string },
    @ConnectedSocket() client: { join: (room: string) => void },
  ): void {
    if (payload?.chatId) {
      client.join(this.roomId(payload.chatId));
    }
  }

  @SubscribeMessage('sendMessage')
  async handleSendMessage(
    @MessageBody()
    payload: {
      content?: string;
      senderId: string;
      chatId: string;
      metadata?: Prisma.InputJsonValue;
    },
  ): Promise<void> {
    if (!payload?.senderId || !payload?.chatId) {
      return;
    }
    const message = await this.messagesService.createAndQueueForAnalysis({
      content: payload.content ?? null,
      senderId: payload.senderId,
      chatId: payload.chatId,
      metadata: payload.metadata ?? undefined,
      sender: { connect: { id: payload.senderId } },
      chat: { connect: { id: payload.chatId } },
    });
    const room = this.roomId(payload.chatId);
    this.server.to(room).emit('newMessage', this.toClientMessage(message));
  }

  private roomId(chatId: string): string {
    return `chat:${chatId}`;
  }

  private toClientMessage(message: {
    id: string;
    content: string | null;
    senderId: string;
    chatId: string;
    metadata: unknown;
    createdAt: Date;
    analysisStatus: string;
    sender?: { id: string; name: string; avatarUrl: string | null };
  }) {
    return {
      id: message.id,
      content: message.content,
      senderId: message.senderId,
      chatId: message.chatId,
      metadata: message.metadata,
      createdAt: message.createdAt.toISOString(),
      analysisStatus: message.analysisStatus,
      sender: message.sender
        ? {
            id: message.sender.id,
            name: message.sender.name,
            avatarUrl: message.sender.avatarUrl,
          }
        : undefined,
    };
  }
}
