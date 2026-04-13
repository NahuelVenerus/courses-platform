import { Resolver, Query } from '@nestjs/graphql';
import { User } from '../domain/user.entity';
import { UsersFindAllService } from '../application/users-find-all.service';

@Resolver(() => User)
export class FindAllUsersResolver {
  constructor(private readonly usersFindAllService: UsersFindAllService) {}

  @Query(() => [User])
  async users(): Promise<User[]> {
    return this.usersFindAllService.execute();
  }
}
