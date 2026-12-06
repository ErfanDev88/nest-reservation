import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type reservationDocument = HydratedDocument<Reservation>;

@Schema()
export class Reservation {
  @Prop({ required: true, unique: true })
  username: string;

  @Prop({required: true})
  age: number;

  @Prop({required: true})
  isBooked: boolean;
}

export const ReserveSchema = SchemaFactory.createForClass(Reservation)