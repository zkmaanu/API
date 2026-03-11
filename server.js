const express = require("express"); //importando o express
const app = express(); //Criando o servidor usando o express
//Criando uma rota principal ( / )
//Estrutura:  servidor.verbo("caminho", (req, res) => {Função} )
//req entra no servidor.
//res sai do servidor
app.get("/", (req, res) => {
  res.send("API de Filmes");
});


// CONFIGURAÇÃO DO SERVIDOR


//Criação da porta, definir onde o servidor vai rodar. Vai rodar na porta 3000
const PORT = 3000;
//Servidor(app), escute (listen) a nossa porta(PORT). E faça tal coisa: Mostre no localhost a nossa porta 3000
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});


// BANCO DE DADOS FICTÍCIO (FILMES)

// Criando um mini banco de dados, array de objetos [{},{},{}]
// Cada objeto representa um filme. 

const filmes = [
  {
    id: 1,
    titulo: "Interestelar",
    genero: "Ficção",
  },
  {
    id: 2,
    titulo: "velozes e furiosos 5",
    genero: "ação",
  },
  {
    id: 3,
    titulo: "As branquelas",
    genero: "Comédia",
  },
  {
    id: 4,
    titulo: "O Poderoso Chefão ",
    genero: "Drama",
  },
  {
    id: 5,
    titulo: "missão impossive ",
    genero: "Ação",
  },
  { id: 6, titulo: "Até que a sorte nos separe", 
    genero: "Comédia" 
  },
  {
    id: 7,
    titulo: "Oblivion",
    genero: "Ficção",
  },
];
//Criando uma rota para mostrar os filmes
app.get("/filmes", (req, res) => {
  res.json(filmes);
});

//parametros rotas

//o id vem dac url. url vem como texto string

app.get("*/filmes/:id" , (req , res) => {

    const IdQueFoiPegoNaURL = Number(req.params.id)

    const filmeEncontrado = filmes.find ((filmes) => filmes.id  ===IdQueFoiPegoNaURL)

  res,json(filmeEncontrado);

});


//cadastro filme

app.post("/filmes", (req,res)=>{

    filmes.push(req.body)
    res.send("filme cadatrado com sucesso!")

})

