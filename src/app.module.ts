import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './schemas/user.schema.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true
    }),  
    MongooseModule.forRoot(
        process.env.MONGODB_URI!
    ),
    MongooseModule.forFeature([
      {name:User.name, schema:UserSchema}
    ])
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
