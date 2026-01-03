import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly UserService: UserService) {}

  @Post("/api/v1/haxball/login")
  async login(@Body() body: any): Promise<any> {
    if(body && body.nickname && body.password){
      let res = await this.UserService.login(body.nickname, body.password)
      return { canAuthenticate: res };
    }
    return { canAuthenticate: false };
  }
  
  @Get()
  ping(): string {
    return "pong";
  }
}

