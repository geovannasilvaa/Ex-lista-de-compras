export default function gerarDiaDaSemana() {
    const dias = [
        "Domingo",
        "Segunda-feira",
        "Terça-feira",
        "Quarta-feira",
        "Quinta-feira",
        "Sexta-feira",
        "Sábado"
    ];
    const hoje = new Date();
    return dias[hoje.getDay()];
}