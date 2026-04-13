import { Injectable } from '@nestjs/common';
import { User } from '../domain/user.entity';
import { UserRepository } from '../domain/user.repository';

@Injectable()
export class CreateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(props: {
    email: string;
    name: string;
    password: string;
  }): Promise<User> {
    const user = new User(props);
    return this.userRepository.create(user);
  }
}
