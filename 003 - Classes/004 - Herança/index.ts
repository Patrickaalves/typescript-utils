/*
  public -      Pode ser acessado tanto pela mesma classe, 
                classes filhas e outras classes.
  ##############################################################################
  protected -   Pode ser acessado pela mesma classe e classes filhas, 
                não pode ser acessado por outras classes.
  ##############################################################################
  private -     Pode ser acessada somente pela própria classe.
*/

class Pessoa {
  protected nome: string = "";
  protected idade: number = 0;

  // assinaturas (somente declarações, sem corpo)
  constructor();
  constructor(nome: string, idade: number);

  // implementação real do construtor
  constructor(nome?: string, idade?: number) {
    if (nome) this.nome = nome;
    if (idade) this.idade = idade;
  }

  public comer(comida: string) {
    return `O ${this.nome} comeu ${comida}`;
  }

  public fezAniversario() {
    return `O ${this.nome} fez tantos anos ${++this.idade}`;
  }
}

class Dener extends Pessoa {
  private profissao: string = "Programador";

  constructor() {
    super();
  }

  public getProfissao() {
    return `${this.nome} trabalha como ${this.profissao}`;
  }
}

const dener = new Dener();
console.log(dener.getProfissao());

class Maria extends Pessoa {
  constructor() {
    super("Maria", 22);
  }
}

const maria = new Maria();
console.log()
