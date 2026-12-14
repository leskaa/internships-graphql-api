import { ObjectType, Field, ID, Int } from 'type-graphql';
import { ObjectId } from 'mongodb';
import { ObjectIdColumn, Column } from 'typeorm';
import ClassStanding from '../graphql-types/ClassStanding';

@ObjectType()
export default class Student {
  @Field(() => ID)
  @ObjectIdColumn()
  _id: ObjectId;

  @Field()
  @Column()
  university: string;

  @Field(() => Int)
  @Column()
  numOfInternships: number;

  @Field(() => ClassStanding)
  @Column()
  classStanding: ClassStanding;
}
