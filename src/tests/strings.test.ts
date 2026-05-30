import { test } from "../decorators/test";
import { suite } from "../decorators/suite";

@suite()
class MinhasStrings {
  @test("concatenação simples")
  concat() {
    if ("a" + "b" !== "ab") throw new Error("falhou");
  }

  @test("uppercase")
  upper() {
    if ("oi".toUpperCase() !== "OI") throw new Error("falhou");
  }

  @test("essa vai falhar")
  falha() {
    throw new Error("forçado");
  }
}
