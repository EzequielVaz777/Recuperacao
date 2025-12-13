const escolha = Number(prompt("Digite 1, 2 ,3, 4 ou 5"));

if (escolha == 1) {

    let c = Number(prompt("Digite a temperatura em graus celsius: "));

    let f = (9 * c + 160) / 5;

    alert("A temperatura em Fahrenheit é: " + f.toFixed(2));

} else if (escolha == 2) {

    let n1 = Number(prompt("Digite a primeira número: "));

    let n2 = Number(prompt("Digite a segunda número: "));

    if (n1 > n2) {
        alert("O maior número é: " + n1);
    } else if (n2 > n1) {
        alert("O maior número é: " + n2);
    } else {
        alert("Os números são iguais.");
    }

} else if (escolha == 3) {

    let soma = 0;

    for (let i = 1; i <= 5; i++) {
        let num = Number(prompt("Digite o número " + i + ": "));
        soma += num;
    }

    let media = soma / 5;

    alert("A média dos números é: " + media.toFixed(2));

} else if (escolha == 4) {

    let n1 = Number(prompt("Digite a primeira número: "));

    let n2 = Number(prompt("Digite a segunda número: "));

    let n3 = Number(prompt("Digite a terceira número: "));

    let menor = n1;

    if (n2 < menor) {
        menor = n2;
    }

    if (n3 < menor) {
        menor = n3;
    }

    alert("O menor número é: " + menor);

} else if (escolha == 5) {

}