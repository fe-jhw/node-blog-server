import { Injectable } from '@nestjs/common';
import { SigninDto } from './dto/sign-in.dto';
import { SignoutDto } from './dto/sign-out.dto';

@Injectable()
export class AuthService {
  signin(signinDto: SigninDto) {
    return 'This action returns all auth';
  }

  signout(signoutDto: SignoutDto) {
    return 'This action returns a #${id} auth';
  }
}
