import bcrypt from 'bcryptjs';
import { Resolver, Mutation, Arg, Ctx, Query, UseMiddleware } from 'type-graphql';
import dataSource from '../dataSource';
import UserResponse from '../graphql-types/UserResponse';
import AuthInput from '../graphql-types/AuthInput';
import User from '../entity/User';
import isAuth from '../middleware/isAuth';
import MyContext from '../graphql-types/MyContext';

const invalidLoginResponse = {
  errors: [
    {
      path: 'email',
      message: 'invalid login',
    },
  ],
};

@Resolver()
export default class AuthResolver {
  @Mutation(() => UserResponse)
  @UseMiddleware(isAuth)
  async register(
    @Arg('input')
    { email, password }: AuthInput,
  ): Promise<UserResponse> {
    const users = dataSource.getMongoRepository(User);
    const existingUser = await users.findOneBy({ email });

    if (existingUser) {
      return {
        errors: [
          {
            path: 'email',
            message: 'already in use',
          },
        ],
      };
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await users.save(users.create({ email, password: hashedPassword }));

    return { user };
  }

  @Mutation(() => UserResponse)
  async login(
    @Arg('input') { email, password }: AuthInput,
    @Ctx() ctx: MyContext,
  ): Promise<UserResponse> {
    const user = await dataSource.getMongoRepository(User).findOneBy({ email });

    if (!user) {
      return invalidLoginResponse;
    }

    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
      return invalidLoginResponse;
    }

    ctx.req.session.userId = user.id.toHexString();

    return { user };
  }

  @Query(() => User, { nullable: true })
  async me(@Ctx() ctx: MyContext): Promise<User | null> {
    const { userId } = ctx.req.session;
    if (!userId) {
      return null;
    }

    return dataSource.getMongoRepository(User).findOneBy({ id: userId });
  }

  @Mutation(() => Boolean)
  async logout(@Ctx() ctx: MyContext): Promise<boolean> {
    return new Promise((res, rej) => {
      ctx.req.session.destroy((err) => {
        if (err) {
          console.log(err);
          return rej(err);
        }

        ctx.res.clearCookie('qid');
        return res(true);
      });
    });
  }
}
