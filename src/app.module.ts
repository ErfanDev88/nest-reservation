import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Reservation, ReserveSchema } from './schemas/reservation.schema.js';
import { CopyReservationModule } from './copy-reservation/copy-reservation.module.js';
import config from 'config';
import { copyReservation } from './hooks/copyReservation.js';
import { Model } from 'mongoose';
import { Copy } from './schemas/copy.schema.js';

@Module({
  imports: [
    MongooseModule.forRoot(config.get('MONGODB_URI')),
    MongooseModule.forFeatureAsync([{
      name:Reservation.name,
      useFactory: (copyModel: Model<Copy>)=>{
        const schema = ReserveSchema;
        schema.post("save",  copyReservation(copyModel))
        return schema
      }
    }]),
    CopyReservationModule,
  ],
  controllers: [AppController],
  providers: [AppService],
  
})
export class AppModule {}
