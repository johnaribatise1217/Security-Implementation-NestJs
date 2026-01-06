import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';

export type AuthInput = {
  username: string;
  password: string;
}

export type SignInData = {
  userId: number;
  username: string;
}

export type AuthResult = {
  accessToken: string;
} & SignInData;

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService : JwtService
  ) {}

  async authenticate(input: AuthInput): Promise<AuthResult> {
    const user = await this.validateUser(input);
    if (!user) {
      throw new UnauthorizedException('Invalid username or password');
    }
    return this.SignIn(user);
  }

  async validateUser(input: AuthInput): Promise<SignInData | null> {
    const user = await this.usersService.findByUsername(input.username);
    if (user && user.password === input.password) {
      const { userId, username } = user;
      return { userId, username };
    }

    return null;
  }

  async SignIn(user: SignInData): Promise<AuthResult> {
    const payload = { username: user.username, sub: user.userId };
    const accessToken = await this.jwtService.sign(payload);
    return {
      accessToken,
      ...user,
    };
  }
}
