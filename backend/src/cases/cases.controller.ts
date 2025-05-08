import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('cases')
@UseGuards(JwtAuthGuard)
export class CasesController {
  @Get()
  getCases() {
    console.log('inside case');
    return { message: 'Here are the cases.' };
  }
}
