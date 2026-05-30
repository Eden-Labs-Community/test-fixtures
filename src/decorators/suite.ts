import { getTests } from "./test";

export function suite() {
  return function <T extends new (...args: any[]) => any>(
    value: T,
    context: ClassDecoratorContext
  ) {
    context.addInitializer(function () {
      const instance = new value();
      const tests = getTests(instance);

      describe(value.name, () => {
        for (const t of tests) {
          const run = async () => { await t.fn(); };
          if (t.skip) {
            it.skip(t.description, run);
          } else if (t.only) {
            it.only(t.description, run);
          } else {
            it(t.description, run);
          }
        }
      });
    });
  };
}
