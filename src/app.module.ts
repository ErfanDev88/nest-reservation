import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Reservation, ReserveSchema } from './schemas/reservation.schema.js';
import config from 'config';

@Module({
  imports: [
    MongooseModule.forRoot(config.get('MONGODB_URI')),
    MongooseModule.forFeature([{ name: Reservation.name, schema: ReserveSchema }]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
