import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';
import { MessagesService } from './messages.service';
import { Prisma } from '@prisma/client';

@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  create(@Body() createMessageDto: Prisma.MessageCreateInput) {
    return this.messagesService.create(createMessageDto);
  }

  @Get()
  findAll(@Query('chatId') chatId?: string) {
    if (chatId) {
      return this.messagesService.findByChatId(chatId);
    }
    return this.messagesService.findAll();
  }

  @Get('chat/:chatId')
  findByChat(
    @Param('chatId', ParseUUIDPipe) chatId: string,
    @Query('take') take?: string,
    @Query('skip') skip?: string,
    @Query('cursor') cursor?: string,
  ) {
    const args: { take?: number; skip?: number; cursor?: { id: string } } = {};
    if (take) args.take = Number(take);
    if (skip) args.skip = Number(skip);
    if (cursor) args.cursor = { id: cursor };
    return this.messagesService.findByChatId(chatId, args);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.messagesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateMessageDto: Prisma.MessageUpdateInput,
  ) {
    return this.messagesService.update(id, updateMessageDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.messagesService.remove(id);
  }

  @Post(':id/analyze')
  processAnalysis(@Param('id', ParseUUIDPipe) id: string) {
    this.messagesService.processMessageForAnalysis(id);
    return { queued: id };
  }
}
