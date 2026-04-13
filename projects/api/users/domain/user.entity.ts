import { Field, ObjectType, ID } from '@nestjs/graphql';
import * as crypto from 'crypto';

@ObjectType()
export class User {
  @Field(() => ID)
  id: string;

  @Field()
  email: string;

  @Field()
  name: string;

  password: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  constructor(props: { email: string; name: string; password?: string }) {
    this.id = crypto.randomUUID();
    this.email = props.email;
    this.name = props.name;
    this.password = props.password || '';
    const now = new Date();
    this.createdAt = now;
    this.updatedAt = now;
  }
}
