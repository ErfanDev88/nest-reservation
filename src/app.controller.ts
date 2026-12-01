import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  ValidationPipe,
} from '@nestjs/common';
import { AppService } from './app.service.js';
import { createUserDto, updateUserDto } from './dto/user.dto.js';

@Controller('app')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/')
  getUsers() {
    return this.appService.getUsers();
  }

  @Get('/:id')
  getUserById(@Param('id') id: string) {
    return this.appService.getUserById(id);
  }

  @Post('/')
  addUser(@Body(new ValidationPipe()) data: createUserDto) {
    return this.appService.addUser(data)
  }

  @Put("/:id")
  updateUser(@Body(new ValidationPipe()) data: updateUserDto, @Param("id") id: string){
    return this.appService.updateUser(data, id)
  }

  @Delete("/:id")
  deleteUser(@Param("id") id:string){
    return this.appService.deleteUser(id);
  }
}
