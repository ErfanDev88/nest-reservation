import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { AppService } from './app.service.js';
import { type User } from './interface/user.interface.js';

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

  @Post('/')
  addUser(@Body() data: User):User[] {
    return this.appService.addUser(data)
  }

  @Put("/:id")
  updateUser(@Body() data: User, @Param("id", ParseIntPipe) id: number){
    return this.appService.updateUser(data, id)
  }

  @Delete("/:id")
  deleteUser(@Param("id", ParseIntPipe) id:number){
    return this.appService.deleteUser(id);
  }
}
