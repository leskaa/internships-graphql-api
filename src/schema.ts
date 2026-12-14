import 'reflect-metadata';
import { GraphQLScalarType } from 'graphql';
import { GraphQLDateTimeISO } from 'graphql-scalars';
import { buildSchema } from 'type-graphql';
import AuthResolver from './resolvers/AuthResolver';
import InternshipResolver from './resolvers/InternshipResolver';

const dateTime = new GraphQLScalarType({
  ...GraphQLDateTimeISO.toConfig(),
  name: 'DateTime',
});

export default function buildApiSchema() {
  return buildSchema({
    resolvers: [AuthResolver, InternshipResolver],
    scalarsMap: [{ type: Date, scalar: dateTime }],
    validate: true,
  });
}
