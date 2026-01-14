import { Controller, Delete, Get, Post, Put } from '@nestjs/common';

@Controller('shifts')
export class ShiftsController {
  @Get()
  getHello(): string {
    return 'hello dani';
  }
  @Post()
  add(): string {
    return `adding`;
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
