import { Injectable, Logger } from '@nestjs/common';
import { DrizzleService } from '../../db/drizzle.service'; // adjust import path to your db instance
import { users } from '../../db/schema'; // adjust to actual schema import
import { eq, sql } from 'drizzle-orm'; // assuming you're using Drizzle ORM
import { User } from '../../auth/domain/user.entity';
import { UserRepositoryInterface } from '../domain/user.repository.interface';
import { P } from 'pino';
import {success , fail } from "../user.constants";

@Injectable()
export class UserRepository implements UserRepositoryInterface {
  constructor(private readonly drizzleService: DrizzleService) {}

  async findByEmail(email: string): Promise<User | null> {
    try {
      const db = this.drizzleService.db;
      if (!db) throw new Error('Database not initialized');

      const result = await db
        .select()
        .from(users)
        .where(eq(users.email, email));
      return result[0] || null;
    } catch (e) {
      Logger.error(e, `error while login`);
      return null;
    }
  }

  async findByUsernameOrEmail(
    username: string,
    email: string,
  ): Promise<User | null> {
    try {
      const db = this.drizzleService.db;
      if (!db) throw new Error('DB not initialized');

      const result = await db
        .select()
        .from(users)
        .where(
          sql`(${users.username} = ${username}) OR (${users.email} = ${email})`, // Using raw SQL syntax
        );

      return result[0] || null;
    } catch (error) {
      Logger.error(error, `error while finding user`);
      return null;
    }
  }

  async createUser(data: {
    username: string;
    email: string;
    password: string;
  }): Promise<void> {
    try {
      const db = this.drizzleService.db;
      if (!db) throw new Error('DB not initialized');

      const result = await db.insert(users).values({
        username: data.username,
        email: data.email,
        password: data.password,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    } catch (error) {
      Logger.error(error, 'Error while creating user');
    }
  }
  async updateLastLogin(id: number): Promise<void> {
    try {
      const db = this.drizzleService.db;
      if (!db) throw new Error('Database not initialized');

      await db
        .update(users)
        .set({ lastLogin: new Date() })
        .where(eq(users.id, id));
    } catch (error) {
      Logger.error(error, `error while update Last Login`);
    }
  }

  async findById(id:number):Promise< User | null >
  {
    try
    {
      const db=this.drizzleService.db;
      if(!db) throw new Error("Database not initialized");


      const userArray=await db
      .select()
      .from(users)
      .where(eq(users.id,id));

      const user=userArray[0];

      return user;
    }
    catch(error)
    {
      Logger.error(error, `error in fetching user by Id`);
      return null;
    }
  }

  async updatePasswordById(pwd:string,id:number):Promise<string>
  {
    try
    {
      const db = this.drizzleService.db;
      if (!db) throw new Error('Database not initialized');

      await db
      .update(users)
      .set({password:pwd})
      .where(eq(users.id,id));

      return success;

    }
    catch(error)
    {
      Logger.error(error, `Error while updating user password`);
      return fail;
    }
  }
}
