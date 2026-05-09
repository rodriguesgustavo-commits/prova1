/* COPIE E COLE ESTE ENUNCIADO NO VSCODE! */

/* Prova prática de recuperação do nivelamento (AV1) + prova (AV2).
Pode consultar o seu GitHub ou o do professor: 
Cópia de outros colegas ou uso de outros sites na internet (Google, IA, etc) = zero na recuperação! 
A prova pode ser realizada em duplas! Responder cada questão com as informações de cada integrante da dupla, basta criar variáveis com nomes diferentes. Exemplo: aluno1 e aluno2 
Para enviar a atividade, poste o código no GitHub de algum integrante da dupla e envie o link na atividade do Class. */

/* 1) (1,0 p) Crie variáveis para armazenar seu nome completo, altura, série e turma. Após isso, mostre no terminal uma mensagem personalizada se apresentando. */

/* 2) (1,0 p) Crie uma lista com 3 esportes que você gosta e mostre-os no terminal, usando o laço de repetição que preferir */

/* 3) (1,5 p) Crie uma condição que verifica se você é maior que o professor Patrick, que possui 1.73 de altura */

/* 4) (1,5 p) Crie um laço de repetição que conta de 0 até -10 */
 
const nome1 = "Gustavo Rodrigues" 
const altura1 = "1.74"
const serie1 = "2°ano"
const turma1 = "DS B"

console.log("Olá, meu nome é " + nome1 + "! Tenho " + altura1 + "estudo no " + serie1 + "da turma " + turma1 + "!" )

const nome2 = "Leonardo Paglia"
const altura2 = "1.75"
const serie2 = "2°ano"
const turma2 = "DS B"

console.log("Olá, meu nome é " + nome2 + "! Tenho " + altura2 + "estudo no " + serie2 + "da turma " + turma2 + "!")

/* 2) Lista de Esportes com Laço de Repetição */
const esportes1 = ["Futebol", "Tênis de mesa", "Vôlei"]

console.log("Esportes favoritos de nome1:")
esportes1.forEach(esporte => {
    console.log("- (esporte)")
})

/* 3) Condição de Altura (Comparação com Professor Patrick - 1.73) */
const alturaProfessor = 1.73;

if (altura1 > alturaProfessor) {
    console.log("(altura1) é mais alto que o Professor Patrick.")
} else {
    console.log("(nome1), é mais baixo ou tem a mesma altura que o Professor Patrick.")
}

/* 4) Laço de repetição de 0 até -10 */
console.log("Contagem de 0 até -10:");
for (let i = 0; i >= -10; i--) {
    console.log(i);
}


