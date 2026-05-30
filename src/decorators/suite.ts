import { getTests } from "./test";

const suiteRegistry: object[] = [];

export function suite() {
  return function <T extends new (...args: any[]) => any>(
    value: T,
    context: ClassDecoratorContext
  ) {
    context.addInitializer(function () {
      suiteRegistry.push(new value());
    });
  };
}

export async function runAll(instance?: object): Promise<void> {
  const targets = instance ? [instance] : suiteRegistry;

  for (const inst of targets) {
    const tests = getTests(inst);
    const hasOnly = tests.some((t) => t.only);
    const suiteName = inst.constructor.name;

    console.log(`\n${suiteName}`);

    for (const { description, fn, skip, only } of tests) {
      if (skip) {
        console.log(`  ⊘ ${description} (skipped)`);
        continue;
      }
      if (hasOnly && !only) {
        console.log(`  ⊘ ${description} (skipped by .only)`);
        continue;
      }
      try {
        await fn();
        console.log(`  ✓ ${description}`);
      } catch {
        console.log(`  ✗ ${description}`);
      }
    }
  }
}
