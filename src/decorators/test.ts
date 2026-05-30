type TestCase = {
  description: string;
  fn: () => void | Promise<void>;
  skip?: boolean;
  only?: boolean;
};

const registry = new WeakMap<object, TestCase[]>();

export function getTests(instance: object): TestCase[] {
  return registry.get(instance) ?? [];
}

export function test(description?: string) {
  return decorator({ description });
}

test.skip = (description?: string) => decorator({ description, isSkip: true });
test.only = (description?: string) => decorator({ description, isOnly: true });

function decorator({ description, isSkip, isOnly }: {
  description: string | undefined;
  isSkip?: boolean;
  isOnly?: boolean;
}) {
  return function (
    value: (this: any) => void | Promise<void>,
    context: ClassMethodDecoratorContext
  ) {
    context.addInitializer(function (this: any) {
      const list = registry.get(this) ?? [];
      list.push({
        description: description ?? String(context.name),
        fn: value.bind(this),
        skip: isSkip,
        only: isOnly,
      });
      registry.set(this, list);
    });
  };
}

