// Option / Maybe: a value that may be absent, without null/undefined leaks
export type Option<T> = { readonly _tag: 'Some'; readonly value: T } | { readonly _tag: 'None' };
export const some = <T>(value: T): Option<T> => ({ _tag: 'Some', value });
export const none: Option<never> = { _tag: 'None' };
export const fromNullable = <T>(value: T | null | undefined): Option<T> =>
  value === null || value === undefined ? none : some(value);
export const mapOption = <T, U>(option: Option<T>, fn: (value: T) => U): Option<U> =>
  option._tag === 'Some' ? some(fn(option.value)) : none;
export const getOrElse = <T>(option: Option<T>, fallback: T): T =>
  option._tag === 'Some' ? option.value : fallback;

// Result / Either: success or a typed failure, instead of throwing
export type Result<T, E> =
  | { readonly _tag: 'Ok'; readonly value: T }
  | { readonly _tag: 'Err'; readonly error: E };
export const ok = <T>(value: T): Result<T, never> => ({ _tag: 'Ok', value });
export const err = <E>(error: E): Result<never, E> => ({ _tag: 'Err', error });
export const mapResult = <T, U, E>(result: Result<T, E>, fn: (value: T) => U): Result<U, E> =>
  result._tag === 'Ok' ? ok(fn(result.value)) : result;
export const flatMapResult = <T, U, E>(
  result: Result<T, E>,
  fn: (value: T) => Result<U, E>,
): Result<U, E> => (result._tag === 'Ok' ? fn(result.value) : result);

// Exhaustive pattern matching: adding a variant breaks compilation here
const assertNever = (value: never): never => {
  throw new Error(`Unhandled variant: ${JSON.stringify(value)}`);
};
export const matchOption = <T, U>(
  option: Option<T>,
  cases: { Some: (value: T) => U; None: () => U },
): U => {
  switch (option._tag) {
    case 'Some': return cases.Some(option.value);
    case 'None': return cases.None();
    default: return assertNever(option);
  }
};
export const matchResult = <T, E, U>(
  result: Result<T, E>,
  cases: { Ok: (value: T) => U; Err: (error: E) => U },
): U => {
  switch (result._tag) {
    case 'Ok': return cases.Ok(result.value);
    case 'Err': return cases.Err(result.error);
    default: return assertNever(result);
  }
};

// Usage in Redux-style code: remote data as a sum type, no boolean soup
export type RemoteData<T, E> =
  | { readonly _tag: 'NotAsked' }
  | { readonly _tag: 'Loading' }
  | { readonly _tag: 'Success'; readonly value: T }
  | { readonly _tag: 'Failure'; readonly error: E };
export const renderRemoteData = <T, E>(
  data: RemoteData<T, E>,
  render: {
    NotAsked: () => string;
    Loading: () => string;
    Success: (value: T) => string;
    Failure: (error: E) => string;
  },
): string => {
  switch (data._tag) {
    case 'NotAsked': return render.NotAsked();
    case 'Loading': return render.Loading();
    case 'Success': return render.Success(data.value);
    case 'Failure': return render.Failure(data.error);
    default: return assertNever(data);
  }
};
