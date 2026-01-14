import { Injectable } from '@nestjs/common';
import { CreateUser } from './dtouser/createUser.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Users } from './user.model';
import * as bcrypt from 'bcrypt'
import { BadRequestException, UnauthorizedException } from '@nestjs/common';
@Injectable()
export class UsersService {
  constructor(
    @InjectModel(Users)
    private readonly userModel: typeof Users
  ) { }
  async create(createUserDto: CreateUser): Promise<{ message: string }> {
    const { name, email, password, role } = createUserDto
    const user = await this.userModel.findOne({ 
      where: {name} 
    });
    if (user) {
      throw new BadRequestException('user already exists');
    }
    const hash = await bcrypt.hash(password, 10)
    const nwe_user = this.userModel.create({
      name: name,
      email: email,
      password: hash,
      role: role
    });
    return {
      message: "the user create sucsses"
    };
  }
  async findOne(username: string): Promise< Users | null> {
    return Users.findOne({ where: { username } })

  }
  async getByid(username: string): Promise< Users | null> {
    return this.userModel.findOne({
      where: { username }
    });
  }
  async removeById(id: string): Promise<{ message: string }> {
    const user = await this.userModel.findOne({
      where: { id }
    });
    if (!user) {
      throw new UnauthorizedException('usern not found');
    }
    await user.destroy();
    return {
      message: 'the user removed sucsses',
    };
  }
  async updateByid(
    user: CreateUser,
    id: string,
  ): Promise<{ message: string; data: any }> {
    if (user.password) {
      user.password = await bcrypt.hash(user.password, 10);
    }
    await this.userModel.update(user, { where: { id } });
    return {
      message: 'the user updated sucsses ',
      data: user,
    };
  }
  findAll(): Promise<Users[]> {
    return this.userModel.findAll();
  }
}


