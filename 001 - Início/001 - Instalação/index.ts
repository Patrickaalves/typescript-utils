// Typescript
// npm install -g typescript
// tsc --init

// Plugin: Code Runner
// npm i -g ts-node // ele fica rodando para que a gente não prescise compilar toda hora nosso typescript (somente para estudo)
// ctrl + alt + n

console.log("npm install -g typescript");

const pedido = (pedido: string) => {
  return `Deu bom o seu pedido ${pedido}`;
};

console.log(pedido("1234"));
