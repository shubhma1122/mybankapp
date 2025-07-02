import { Module,forwardRef } from '@nestjs/common';
import { UserController } from './controlller/user.controller';
import { DatabaseModule } from 'src/db/db.module';
import { UserRepository } from './infra/user.repository';
import { UserService } from './service/user.service';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [DatabaseModule,forwardRef(() => AuthModule)],
  controllers: [UserController],
  providers: [
    { provide: 'userRepositoryInterface', useClass: UserRepository },
    UserService,
  ],
  exports: [UserService],
})
export class UserModule {}
