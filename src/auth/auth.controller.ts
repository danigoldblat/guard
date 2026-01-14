import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Post, Put, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Login } from './dtoAuth/login.dto';
import { type Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) { }
  @HttpCode(HttpStatus.OK)
  @Get()
  getHello(): string {
    return 'hello dani';
  }
  @Post('login')
  async signIn(@Body() signInDto: Login, @Res() res: Response) {
    const { access_token } = await this.authService.signIn(signInDto.username, signInDto.password);
    res.header({ "access_token": access_token })
    res.json("login saccess")
  }

  @Put()
  updet(): string {
    return `updet`;
  }
  @Delete()
  remove(): string {
    return `delete`;
  }
}
