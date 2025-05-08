import { User } from './user.entity';

export interface UserRepositoryInterface {
  findByUsernameOrEmail(username: string, email: string): Promise<User | null>;
  createUser(data: {
    username: string;
    email: string;
    password: string;
  }): Promise<void>;
  findByEmail(email: string): Promise<User | null>;
  updateLastLogin(id: number): Promise<void>;
}
