// Aula 01
/*
alert('Boas vindas ao jogo do Número Secreto');
let numeroSecreto = 5;
let chute = prompt('Escolha um número entre 1 e 10');

if (chute == numeroSecreto) {
    console.log('Isso ai! Você descobriu o número secreto (5)');
*/


/*
alert("Estou aprendendo JavaScript");
// Pede o nome da pessoa e guarda na variável.
// O prompt é utilizado para coletar informações do usuário.
let temPao = prompt("Você tem pão em casa? Responda com sim ou não");

if (temPao === "sim") {
    alert("Fazer sanduíche");
} else {
    alert("Fazer miojo");
}
*/

// Desafios 
/*
alert("Boas vindas ao nosso site!")
let nome = "Lua";
let idade = 25;
let numeroDeVendas = 50;
let saldoDisponivel = 1000;


alert ("Erro! Preencha todos os campos.");
let mensagemDeErro = 'Erro! Preencha todos os campos.';
(alert (mensagemDeErro));

let nome = prompt("Qual é o seu nome?");
let idade = Number (prompt("Qual é a sua idade?"));
if (idade >=  18) {
    alert (`Caro ${nome}, você tem permissão para tirar a habilitação!`)
} else {
    alert(`${nome}, você ainda não tem permissão de tirar a sua habilitação.`)
}



/*
// Teste com outro E se e Senão (if e Else)

if (idade >= 18) {
    alert ("Pode tirar a habilitação!")
} else {
    alert ("Você não tem a idade adequada")
}
*/


// Aula 02 Atividade 02. Else e Comentários
// Barra Barra = comentário
/*
alert('Boas vindas ao Jogo do Número Secreto!');
let numeroSecreto = 5;
console.log(numeroSecreto);
let chute = prompt('Escolha um número entre 1 e 10');


if (chute == numeroSecreto) {
    alert ('Isso ai" Você descobriu o número secreto (5).');

} else {
alert('Você errou :(')
}
*/

/*
//Aula 02 Atividade 03. Concatenação
alert('Boas vindas ao Jogo do Número Secreto!');
let numeroSecreto = 4; //importante frizar: numeros nao precisam de aspas. (','); (",")
console.log(numeroSecreto);
let chute = prompt('Escolha um número entre 1 e 10');

console.log('Resultado da comparação', chute == numeroSecreto);
if (chute == numeroSecreto) {
    alert (`Isso ai" Você descobriu o número secreto ${numeroSecreto}.`);
    console.log('numeroSecreto')
} else {
alert('Você errou :(. O número secreto era ' + numeroSecreto)
    console.log('Valor do chute', + chute)
}
*/


//DESAFIO ATIVIDADE 09 LOGICA DE PROGRAMAÇÃO
/*alert('Boas Vindas, novo usuário!');
let diaSemana = ['Sábado', 'Domingo'];
console.log(diaSemana);

//EXERCICIO 01
let diaUsuario = prompt('Qual dia da semana é hoje?')
if (diaSemana.includes(diaUsuario)) {
    alert('Bom fim de semana');
} else {
    alert('Boa semana!');
}*/


//EXERCICIO 02
/*
alert('Boas vindas, novo usuário!');
let numeroTipo = prompt('Digite um número:');
console.log(numeroTipo)

if (numeroTipo <= -1) {
    alert('Número Negativo!')
} else {
    alert('Número Positivo')
}
*/

//ATIVIDADE 03
/*
alert('Boas vindas, novo usuário!');
alert('Hoje iremos fazer um teste para medir o seu QI. Vamos começar?');
let pontuacaoParaAtingir = 100;
let saldoUsuario = 0;


let perguntaUm = prompt('Quantos dias contém um ano bissexto?');
if (perguntaUm == 366) {
    alert('Parabéns, você acertou! Você recebeu 25 pontos. Próxima pergunta:');
    saldoUsuario += 25
    console.log(saldoUsuario);
    console.log(perguntaUm);
} else {
    alert('Resposta errada. Próxima pergunta:');

}

let perguntaDois = prompt('Qual é o componente do computador que armazena temporariamente as informações do computador');
if(perguntaDois.toLocaleLowerCase() === 'memoria ram' || perguntaDois.toLocaleLowerCase() === 'ram' ) {
    alert('Parabéns, você acertou! Você recebeu 25 pontos. Próxima pergunta:');
    saldoUsuario += 25
    console.log(saldoUsuario);
    console.log(perguntaDois);
} else {
    alert('Resposta errada. Próxima pergunta:');
}

let perguntaTres = prompt('Um byte tem quantos bits?');
if(perguntaTres == '8 bits') {
    alert('Parabéns, você acertou! Você recebeu 25 pontos. Próxima pergunta:');
    saldoUsuario += 25
    console.log(saldoUsuario);
    console.log(perguntaTres);
} else {
    alert('Resposta errada. Próxima pergunta:');
}

let perguntaQuatro = prompt('As 3 principais linguagens da programação para ser considerado um FullStack são:');
if(perguntaQuatro.toLocaleLowerCase() == 'html, css e javascript' || perguntaQuatro.toLocaleLowerCase() == 'html, css e js') {
    alert('Parabéns, você acertou! Você recebeu 25 pontos. Próxima pergunta:');
    saldoUsuario += 25
    console.log(saldoUsuario);
    console.log(perguntaQuatro);
} else {
    alert('Resposta errada. Próxima pergunta:');
}

let perguntaCinco = prompt('Qual é o valor da raiz quadrada de 144?');
if(perguntaCinco == 12){
    alert('Parabéns, você acertou! Você recebeu 25 pontos. Próxima pergunta:');
    saldoUsuario += 25
    console.log(saldoUsuario);
    console.log(perguntaCinco);
} else {
    alert('Resposta errada. Próxima pergunta:');
}


if (saldoUsuario >= 100) {
    alert(` Parabens! Sua pontuação foi de ${saldoUsuario} Você passou no teste! `)
} else {
    alert(` Sua pontuação foi de ${saldoUsuario} Tente novamente para atingir os 100!. `)
}
*/


//ATIVIDADE 04
/*
alert('Boas vindas, novo usuário!');
let saldoConta = prompt('Informe o seu saldo bancário.')
if (Number.saldoConta <= 0) {
    alert(`Seu saldo bancário é equivalente á ${saldoConta}. Seu saldo está negativo. `)
    console.log(saldoConta);
} else {
    alert(`Seu saldo bancário é equivalente á ${saldoConta}. Seu saldo está positivo.`)
    console.log(saldoConta)
}
*/

//ATIVIDADE 05
let nomeUsuario = prompt ('Por favor, insira o seu nome');
    alert(`Boas Vindas, ${nomeUsuario}!`)
