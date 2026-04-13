import { Field, ID, ObjectType } from '@nestjs/graphql';
import * as crypto from 'crypto';

@ObjectType()
export abstract class BaseEntity {
  @Field(() => ID)
  id!: string;

  @Field(() => Date)
  createdAt!: Date;

  @Field(() => Date)
  updatedAt!: Date;

  constructor() {
    this.id = crypto.randomUUID();
    const now = new Date();
    this.createdAt = now;
    this.updatedAt = now;
  }
}
