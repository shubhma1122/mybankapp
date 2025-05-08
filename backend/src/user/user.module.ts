import { Module } from '@nestjs/common';
import { UserController } from './controlller/user.controller';
import { DatabaseModule } from 'src/db/db.module';
import { UserRepository } from './infra/user.repository';
import { UserService } from './service/user.service';

@Module({
  imports: [DatabaseModule],
  controllers: [UserController],
  providers: [
    { provide: 'userRepositoryInterface', useClass: UserRepository },
    UserService,
  ],
  exports: [UserService],
})
export class UserModule {}
