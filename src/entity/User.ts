import { ObjectId } from 'mongodb';
import { Entity, Column, ObjectIdColumn } from 'typeorm';
import { Field, Float, ObjectType } from 'type-graphql';

@ObjectType()
@Entity()
export default class User {
  @Field(() => Float)
  @ObjectIdColumn()
  id: ObjectId;

  @Field()
  @Column('text', { unique: true })
  email: string;

  @Column()
  password: string;
}
