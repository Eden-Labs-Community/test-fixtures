import { test } from "../decorators/test";
import { suite } from "../decorators/suite";

@suite()
class MinhasContas {
  @test("1 + 1 deve dar 2")
  soma() {
    if (1 + 1 !== 2) throw new Error("matemática quebrou");
  }

  @test()
  subtracao() {
    if (5 - 3 !== 2) throw new Error("falhou");
  }

  @test.skip("esse aqui está pausado")
  pulado() {
    throw new Error("nem deveria rodar");
  }
}
