import { Module } from '@nestjs/common';
import { CopyReservationController } from './copy-reservation.controller.js';
import { CopyReservationService } from './copy-reservation.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Copy, copySchema } from '../schemas/copy.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Copy.name, schema: copySchema }]),
  ],
  controllers: [CopyReservationController],
  providers: [CopyReservationService],
})
export class CopyReservationModule {}
