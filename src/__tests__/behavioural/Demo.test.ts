import { AbstractEdenTest } from "../../AbstractEdenTest";
import { suite } from "../../decorators/suite";
import { test } from "../../decorators/test";

@suite()
class DemoSuite extends AbstractEdenTest {
  @test("1 + 1 deve dar 2")
  soma() {
    expect(1 + 1).toBe(2);
  }

  @test()
  subtracao() {
    expect(5 - 3).toBe(2);
  }

  @test.skip("pausado de propósito")
  pulado() {
    throw new Error("nem roda");
  }

  @test("async também")
  async esperaUmPouco() {
    await new Promise((r) => setTimeout(r, 10));
    expect(2 + 2).toBe(4);
  }
}
