export function iteratorOf<T>(value: T): IteratorObject<T> {
  return [value].values();
}

export function* concat<T>(...iters: readonly Iterable<T>[]): Generator<T> {
  for (const iter of iters) {
    yield* iter;
  }
}
