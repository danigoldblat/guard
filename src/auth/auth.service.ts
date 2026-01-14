import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt'
import { Login } from './dtoAuth/login.dto';

@Injectable()
export class AuthService {

    constructor(private usersService: UsersService ,  private jwtService: JwtService) { }
    async signIn(username: string, password: string)
        :Promise<{ access_token: string }> {

        const user: Login | null =await this.usersService.findOne(username);
        if (!user) {
            throw new UnauthorizedException("User not found");
        }
        const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException();
    }
        const payload = {  username: user.name , role: user.role } 
    return {
            access_token: await this.jwtService.signAsync(payload)
    }
  }

}



