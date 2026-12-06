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
import { createReserveDto, updateReserveDto } from './dto/reservation.dto.js';

@Controller('app')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/')
  async getReservation() {
    return this.appService.getReservation();
  }

  @Get('/:id')
  async getReserveById(@Param('id') id: string) {
    return this.appService.getReserveById(id);
  }

  @Post('/')
  async createReservation(@Body(new ValidationPipe()) data: createReserveDto) {
    return this.appService.createReservation(data)
  }

  @Put("/:id")
  async updateReservation(@Body(new ValidationPipe()) data: updateReserveDto, @Param("id") id: string){
    return this.appService.updateReservation(data, id)
  }

  @Delete("/:id")
  async deleteReserve(@Param("id") id: string){
    return this.appService.deleteReserve(id);
  }
}
