import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './database/schema/profileschema';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
  ) {}

  async login(nickname: string, password: string): Promise<any> {
    const user = await this.userModel.findOne({ nickname }).exec();
    if(user) {
      const isMatch = await bcrypt.compare(password, user.password)
      return isMatch;
    }
    return false;
  }
}
