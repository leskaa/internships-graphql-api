import assert from 'node:assert/strict';
import { test } from 'node:test';
import { graphql } from 'graphql';
import buildApiSchema from '../src/schema';

const apiSchema = buildApiSchema();
const anonymousContext = { req: { session: {} } };

test('me returns null when the session has no user', async () => {
  const result = await graphql({
    schema: await apiSchema,
    source: '{ me { email } }',
    contextValue: anonymousContext,
  });

  assert.equal(result.errors, undefined);
  assert.equal(result.data?.me, null);
});

test('anonymous sessions cannot list unverified internships', async () => {
  const result = await graphql({
    schema: await apiSchema,
    source: '{ unverifiedInternships { title } }',
    contextValue: anonymousContext,
  });

  assert.deepEqual(
    result.errors?.map((error) => ({ code: error.extensions.code, path: error.path })),
    [{ code: 'UNAUTHENTICATED', path: ['unverifiedInternships'] }],
  );
  assert.equal(result.data, null);
});

test('the User type does not expose passwords', async () => {
  const result = await graphql({
    schema: await apiSchema,
    source: '{ me { password } }',
    contextValue: anonymousContext,
  });

  assert.equal(result.data, undefined);
  assert.match(result.errors?.[0]?.message ?? '', /Cannot query field "password" on type "User"/);
});
