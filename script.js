//Estrutura de uma função tradicional:

function nomeDaFuncao() {
  //Código à ser executado
}

nomeDaFuncao();

//function: Palavra chave para criar uma função
//nomeDaFuncao: É o nome dado para a função.
// () : Parâmetros, ou seja, os valores que a função recebe.
// {} : Dentro das chaves fica o código que a função vai executar.

//------------ Console.log

function dizerOla() {
  console.log("Olá!!");
}

dizerOla(); //Ativando a função

//--------- Alert

function meuNome() {
  //  alert("Sara Reis")
}

meuNome();

//---Função simples - Mostrando no H2

function mensagem() {
  const titulo = document.getElementById("titulo");
  //Seleciona o h2 pelo o ID

  titulo.textContent = "Sextou!!!";
  //Coloca o texto dentro do H2
}
mensagem();

//--- Função com Parâmetro () e argumento.

//Parâmetros: Caixinha que vai receber o valor
//Argumentos: "valor" que você coloca na caixinha

function boasVindas(aluno1, aluno2) {
  //alert("Bem vindo(a),"  + aluno1 + aluno2)
}

boasVindas("Arnaldo", "Pedro"); //Preenchendo o parâmetro (aluno) com esse valor ("Arnaldo")

//------Arrow Function  =>  -----------
//O jeito mais moderno e mais curto de escrever funções.

//Exemplo 1 - Básico com arrow function
//Estrutura de uma arrow function

//const nomeDaFuncao = (parâmetro) => {
// código a ser executado
//}

//Exemplo 2 - Basíco com arrow function

const nome = (nome) => {
 // alert(nome);
};
nome("Dandara");


//-----Exemplo 3, Mostrar o animal ------- 
// Evento de click, ao clicar, execute uma função

const mostrarAnimal = () => {

    const animalDigitado = document.getElementById("animal").value;

    document.getElementById("resultado").textContent = animalDigitado
}


//animalDigitado: Armazena o que o usuário escrever

//document.getElementById("resultado") : Selecione o H2

//textContent = animalDigitado : Escreva o valor do input no h2
