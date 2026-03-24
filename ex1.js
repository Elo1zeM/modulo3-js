//Exercício 1: Aritméticos e Atribuição Composta
//Seiya possui um cosmoBase de 100. Ao usar o Meteoro de Pégaso, seu cosmo é multiplicado por 5, 
// e em seguida, ele sofre uma penalidade exaustiva de 50 pontos.
//Missão: Escreva as operações em JavaScript usando operadores de atribuição composta. 
// Qual é o valor final da variável cosmoBase?

let cosmoBase = 100;
cosmoBase *= 5; //ao usar o meteoro, o cosmo é multiplicado por 5
cosmoBase -= 50; //com a penalidade, o cosmo é reduzido em 50 pontos
console.log(cosmoBase); //resultado: 450