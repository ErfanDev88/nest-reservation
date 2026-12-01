import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type userDocument = HydratedDocument<User>;

@Schema()
export class User {
  @Prop({ required: true, unique: true })
  username: string;

  @Prop()
  firstname?: string;

  @Prop()
  lastname?: string;

  @Prop()
  age?: number;
}

export const UserSchema = SchemaFactory.createForClass(User)