import { Injectable } from '@nestjs/common';
import { UserRepository } from '../domain/user.repository';
import { User } from '../domain/user.entity';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(private prisma: PrismaService) {}

  async create(user: User): Promise<User> {
    const created = await this.prisma.user.create({
      data: {
        id: user.id,
        email: user.email,
        name: user.name,
        password: user.password,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
    return new User({
      email: created.email,
      name: created.name,
      password: created.password,
    });
  }

  async findAll(): Promise<User[]> {
    const users: User[] = await this.prisma.user.findMany();
    return users.map(
      (user) =>
        new User({
          email: user.email,
          name: user.name,
          password: user.password,
        }),
    );
  }

  async findById(id: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) return null;
    return new User({
      email: user.email,
      name: user.name,
      password: user.password,
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) return null;
    return new User({
      email: user.email,
      name: user.name,
      password: user.password,
    });
  }
}
