/* eslint-disable no-param-reassign */
import { Query, Resolver, Mutation, Arg, UseMiddleware } from 'type-graphql';
import { ObjectId } from 'mongodb';
import dataSource from '../dataSource';
import UnverifiedInternship from '../entity/UnverifiedInternship';
import isAuth from '../middleware/isAuth';
import InternshipUpdateInput from '../graphql-types/InternshipUpdateInput';
import Internship from '../entity/Internship';
import InternshipInput from '../graphql-types/InternshipInput';

@Resolver()
export default class InternshipResolver {
  @Mutation(() => Internship)
  // @UseMiddleware(isAuth)
  async createInternship(@Arg('options', () => InternshipInput) options: InternshipInput) {
    const manager = dataSource.mongoManager;
    const internship = manager.create(Internship, options);
    const createdInternship = await manager.save(internship);
    return createdInternship;
  }

  @Mutation(() => UnverifiedInternship)
  async createUnverifiedInternship(
    @Arg('options', () => InternshipInput) options: InternshipInput,
  ) {
    const manager = dataSource.mongoManager;
    const unverifiedInternship = manager.create(UnverifiedInternship, options);
    const createdInternship = await manager.save(unverifiedInternship);
    return createdInternship;
  }

  @Mutation(() => Boolean)
  @UseMiddleware(isAuth)
  async updateInternship(
    @Arg('id') id: string,
    @Arg('input', () => InternshipUpdateInput) input: InternshipUpdateInput,
  ) {
    const manager = dataSource.mongoManager;
    const filter = { _id: new ObjectId(id) };
    const internship = await manager.findOneBy(Internship, filter);
    if (internship) {
      if (input.compensation) {
        if (!input.compensation.base && internship.compensation.base) {
          input.compensation.base = internship.compensation.base;
        }
        if (!input.compensation.bonus && internship.compensation.bonus) {
          input.compensation.bonus = internship.compensation.bonus;
        }
        if (!input.compensation.benefits && internship.compensation.benefits) {
          input.compensation.benefits = internship.compensation.benefits;
        }
      }
      if (input.student) {
        if (!input.student.classStanding && internship.student.classStanding) {
          input.student.classStanding = internship.student.classStanding;
        }
        if (!input.student.numOfInternships && internship.student.numOfInternships) {
          input.student.numOfInternships = internship.student.numOfInternships;
        }
        if (!input.student.university && internship.student.university) {
          input.student.university = internship.student.university;
        }
      }
    }
    const result = await manager.updateOne(Internship, filter, { $set: input });
    return result.modifiedCount === 1;
  }

  @Mutation(() => Boolean)
  @UseMiddleware(isAuth)
  async deleteInternship(@Arg('id') id: string) {
    const manager = dataSource.mongoManager;
    const result = await manager.deleteOne(Internship, {
      _id: new ObjectId(id),
    });
    return result.deletedCount === 1;
  }

  @Mutation(() => Boolean)
  @UseMiddleware(isAuth)
  async deleteUnverifiedInternship(@Arg('id') id: string) {
    const manager = dataSource.mongoManager;
    const result = await manager.deleteOne(UnverifiedInternship, {
      _id: new ObjectId(id),
    });
    return result.deletedCount === 1;
  }

  @Query(() => [Internship])
  async internships() {
    const manager = dataSource.mongoManager;
    const internships = await manager.find(Internship);
    return internships;
  }

  @Query(() => [UnverifiedInternship])
  @UseMiddleware(isAuth)
  async unverifiedInternships() {
    const manager = dataSource.mongoManager;
    const unverifiedInternships = await manager.find(UnverifiedInternship);
    return unverifiedInternships;
  }

  @Query(() => Internship)
  async internship(@Arg('id') id: string) {
    const manager = dataSource.mongoManager;
    const internship = await manager.findOneBy(Internship, { _id: new ObjectId(id) });
    return internship;
  }

  @Query(() => UnverifiedInternship)
  @UseMiddleware(isAuth)
  async unverifiedInternship(@Arg('id') id: string) {
    const manager = dataSource.mongoManager;
    const unverifiedInternship = await manager.findOneBy(UnverifiedInternship, {
      _id: new ObjectId(id),
    });
    return unverifiedInternship;
  }
}
