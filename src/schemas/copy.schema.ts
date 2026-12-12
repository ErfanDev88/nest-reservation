import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type copyDocument = HydratedDocument<Copy>;

@Schema()
export class Copy {
  @Prop({ required: true, unique: true })
  username: string;

  @Prop({required: true})
  age: number;

  @Prop({required: true})
  isBooked: boolean;
}

export const copySchema = SchemaFactory.createForClass(Copy)