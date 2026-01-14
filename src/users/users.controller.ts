import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { CreateUser } from './dtouser/createUser.dto';
import { UsersService } from './users.service';
import { Users } from './user.model';
import { AuthGuard } from 'src/auth/auth.guard';
@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}
  @Get()
  getHello(): string {
    return 'hello dani';
  }
  @Get(':name')
  async findOne(@Param('name') name: string): Promise<CreateUser|null> {
    return await this.userService.findOne(name);
  }
  @UseGuards(AuthGuard)
  @Post()
  async createUser(@Body() createUser: CreateUser){
    await this.userService.create(createUser);
    return { message: 'Registration was successful' };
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
