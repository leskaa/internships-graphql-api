import 'reflect-metadata';
import { ApolloServer } from '@apollo/server';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { expressMiddleware } from '@as-integrations/express4';
import { RedisStore } from 'connect-redis';
import cors from 'cors';
import express from 'express';
import session from 'express-session';
import { createClient } from 'redis';
import dataSource from './dataSource';
import MyContext from './graphql-types/MyContext';
import buildApiSchema from './schema';

(async () => {
  const app = express();

  // Setup Redis / Sessions
  const redisClient = createClient({ url: process.env.REDIS_URL });
  redisClient.on('error', (error) => console.error('Redis client error', error));
  await redisClient.connect();

  app.use(
    session({
      store: new RedisStore({ client: redisClient }),
      name: 'qid',
      secret: process.env.SESSION_SECRET || 'localdeveloper',
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        secure: false,
        // secure: process.env.NODE_ENV === 'production',
        maxAge: 1000 * 60 * 60 * 24 * 7 * 365,
      },
    }),
  );

  // Setup MongoDB Connection
  await dataSource.initialize();

  // Setup Apollo GraphQL Server
  const apolloServer = new ApolloServer<MyContext>({
    schema: await buildApiSchema(),
    plugins: [ApolloServerPluginLandingPageLocalDefault({ embed: true, includeCookies: true })],
    introspection: true,
    allowBatchedHttpRequests: true,
  });
  await apolloServer.start();
  app.use('/.well-known/apollo/server-health', (_req, res) => {
    res.type('application/health+json').json({ status: 'pass' });
  });
  app.use(
    '/graphql',
    cors(),
    express.json(),
    expressMiddleware(apolloServer, { context: async ({ req, res }) => ({ req, res }) }),
  );

  // Start the server
  const port = process.env.PORT || 4000;
  app.listen(port, () => {
    console.info(`🚀  Express server started on port ${port}!`);
  });
})();
