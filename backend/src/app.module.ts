import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { UserService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './database/schema/profileschema';
import { ConfigModule } from '@nestjs/config';
@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGODB_URI || ""),
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]), 
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [AppController],
  providers: [UserService],
})
export class AppModule {}
