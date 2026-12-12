import { Model } from 'mongoose';
import { Copy } from '../schemas/copy.schema.js';

export function copyReservation(copyModel: Model<Copy>) {
  return async function (doc: any) {
    console.log(doc);
    if(!doc) return "doc is undefind"
    await copyModel.create({
      username: doc.username,
      age: doc.age,
      isBooked: doc.isBooked,
    });
  };
}
