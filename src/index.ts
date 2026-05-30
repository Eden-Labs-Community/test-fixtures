import { test, runAll } from "./decorators/test";

class MinhasContas {
  @test("1 + 1 deve dar 2")
  soma() {
    if (1 + 1 !== 2) throw new Error("matemática quebrou");
  }

  @test()
  subtracao() {
    if (5 - 3 !== 2) throw new Error("falhou");
  }

  @test("esse aqui vai falhar de propósito")
  falhaDeProposito() {
    throw new Error("erro forçado pra você ver o ✗");
  }

  @test.only("só esse aqui vai rodar")
  focado() {
    if (10 + 10 !== 20) throw new Error("falhou");
  }

  @test("async também funciona")
  async esperaUmPouco() {
    await new Promise((r) => setTimeout(r, 10));
    if (2 + 2 !== 4) throw new Error("falhou");
  }

  @test.skip("esse aqui está pausado")
  pulado() {
    throw new Error("nem deveria rodar");
  }
}

runAll(new MinhasContas());
