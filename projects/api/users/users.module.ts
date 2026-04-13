import { Module } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { UserRepository } from './domain/user.repository';
import { PrismaUserRepository } from './infrastructure/prisma-user.repository';
import { CreateUserUseCase } from './application/create-user.usercase';
import { UsersFindAllService } from './application/users-find-all.service';
import { FindAllUsersResolver } from './controllers/find-all-users.resolver';

@Module({
  providers: [
    PrismaService, // <--- acá
    PrismaUserRepository,
    {
      provide: UserRepository,
      useClass: PrismaUserRepository,
    },
    {
      provide: CreateUserUseCase,
      useFactory: (repo: PrismaUserRepository) => new CreateUserUseCase(repo),
      inject: [PrismaUserRepository],
    },
    UsersFindAllService,
    FindAllUsersResolver,
  ],
})
export class UsersModule {}
