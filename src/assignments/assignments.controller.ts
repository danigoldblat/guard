import { Controller, Delete, Get, Post, Put } from '@nestjs/common';

@Controller('assignments')
export class AssignmentsController {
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
