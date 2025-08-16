/*
  Uma classe TypeScript é uma estrutura de programação orientada a objetos
  que possui um conjunto de propriedades e métodos.

  A classe é um modelo para criar objetos, permitindo que você defina
  uma estrutura com propriedades e comportamentos.
*/
var Pessoa = /** @class */ (function () {
    function Pessoa(nome, idade) {
        this.nome = "";
        this.idade = 0;
        this.nome = nome;
        this.idade = idade;
    }
    return Pessoa;
}());
var pessoa1 = new Pessoa("Dener Troquatte", 31);
var pessoa2 = new Pessoa("João da Silva", 67);
console.log(pessoa1.nome);
console.log(pessoa1.idade);
console.log(pessoa2.nome);
console.log(pessoa2.idade);
