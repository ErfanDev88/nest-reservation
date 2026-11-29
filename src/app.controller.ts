import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller('app')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/')
  getUsers() {
    return this.appService.getUsers();
  }

  @Get('/:id')
  getUserById(@Param('id', ParseIntPipe) id: number) {
    return this.appService.getUserById(id);
  }
}
