describe("Módulo 2 - Validação de Acesso (Maioridade)", function() {

  it("CT06 - Deve classificar como 'Menor de idade' quando a idade for menor que 18", function() {
    expect(verificarMaioridade(17)).toBe("Menor de idade");
  });

  it("CT07 - Deve classificar como 'Maior de idade' quando a idade for exatamente 18", function() {
    expect(verificarMaioridade(18)).toBe("Maior de idade");
  });

  it("CT08 - Deve classificar como 'Maior de idade' quando a idade for maior que 18", function() {
    expect(verificarMaioridade(25)).toBe("Maior de idade");
  });

});
