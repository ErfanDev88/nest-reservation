import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  ValidationPipe,
} from '@nestjs/common';
import { AppService } from './app.service.js';
import { type User } from './interface/user.interface.js';
import { createUserDto, updateUserDto } from './dto/user.dto.js';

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
  addUser(@Body(new ValidationPipe()) data: createUserDto):User[] {
    return this.appService.addUser(data)
  }

  @Put("/:id")
  updateUser(@Body(new ValidationPipe()) data: updateUserDto, @Param("id", ParseIntPipe) id: number){
    return this.appService.updateUser(data, id)
  }

  @Delete("/:id")
  deleteUser(@Param("id", ParseIntPipe) id:number){
    return this.appService.deleteUser(id);
  }
}
