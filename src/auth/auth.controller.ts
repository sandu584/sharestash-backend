import { Controller, Post, Body, UseGuards, Request, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import * as bcrypt from 'bcrypt';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) { }

  @Post('signup')
  async signup(@Body() body: any) {
    const { email, password } = body;
    return this.authService.signup(email, password);
  }

  @Post('login')
  async login(@Body() body: any) {
    const { email, password } = body;
    return this.authService.login(email, password);
  }

  @UseGuards(JwtAuthGuard)
  @Post('verify-password')
  async verifyPassword(@Request() req, @Body() body: { password: string }) {

    const user = await this.authService.validateUserByEmail(req.user.email);

    const isValid = await bcrypt.compare(body.password, user.password);

    if (!isValid) {
      throw new UnauthorizedException('Invalid password');
    }

    return { success: true };
  }
}