const usuarios = [
  {
    nome: "Carlos",
    idade: 28,
    email: "carlos@exemplo.com",
    cidade: "São Paulo",
    interesses: ["Música", "Tecnologia", "Fotografia"]
  },
  {
    nome: "Beatriz",
    idade: 22,
    email: "beatriz@exemplo.com",
    cidade: "Rio de Janeiro",
    interesses: ["Viagens", "Leitura", "Cinema"]
  }
];

//DESAFIO 1
const [primeiroUsuario] = usuarios;
const { nome, cidade } = primeiroUsuario || {};
console.log(nome);
console.log(cidade);

//DESAFIO 2
const usuariosDoNorte = [...usuarios, {
  nome: "Ana",
  idade: 30,
  email: "ana@exemplo.com",
  cidade: "Manaus",
  interesses: ["Natureza", "Aventura", "Culinária"]
}];

//DESAFIO 3
const anaAtualizada = {
  ...usuarios.find(usuario => usuario.nome === "Beatriz"),
  email: "bia.dev@exemplo.com",
};

//DESAFIO 4
usuarios.forEach(mostrarInteresses);

function mostrarInteresses({ nome, interesses }) {
   console.log(`${nome} tem interesse em: ${interesses.join(', ')}`);
}