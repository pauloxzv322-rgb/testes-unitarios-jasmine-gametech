describe("Módulo 1 - Calculadora", function() {
  
  it("CT01 - Deve realizar a soma de dois números corretamente", function() {
    expect(somar(5, 3)).toBe(8);
  });

  it("CT02 - Deve realizar a subtração de dois números corretamente", function() {
    expect(subtrair(10, 4)).toBe(6);
  });

  it("CT03 - Deve realizar a multiplicação de dois números corretamente", function() {
    expect(multiplicar(3, 5)).toBe(15);
  });

  it("CT04 - Deve realizar a divisão de dois números corretamente", function() {
    expect(dividir(20, 4)).toBe(5);
  });

  it("CT05 - Deve retornar mensagem de erro ao tentar dividir por zero", function() {
    expect(dividir(10, 0)).toBe("Erro: divisão por zero");
  });

});
