import { GraphQLError } from 'graphql';
import { MiddlewareFn } from 'type-graphql';
import MyContext from '../graphql-types/MyContext';

const isAuth: MiddlewareFn<MyContext> = async ({ context }, next) => {
  if (!context.req.session.userId) {
    throw new GraphQLError('not authenticated', { extensions: { code: 'UNAUTHENTICATED' } });
  }

  return next();
};

export default isAuth;
