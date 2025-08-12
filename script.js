let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativasMaximas = 10;
let tentativasRestantes = tentativasMaximas;

document.getElementById("tentativasRestantes").textContent = `Tentativas restantes: ${tentativasRestantes}`;

document.getElementById("btnChutar").addEventListener("click", function() {
    let palpite = parseInt(document.getElementById("palpite").value);

    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        document.getElementById("mensagem").textContent = "⚠️ Digite um número válido entre 1 e 100.";
        return;
    }

    tentativasRestantes--;

    if (palpite === numeroSecreto) {
        document.getElementById("mensagem").textContent = `🎉 Parabéns! Você acertou! O número era ${numeroSecreto}.`;
        document.getElementById("btnChutar").disabled = true;
        document.getElementById("palpite").disabled = true;
    } else if (tentativasRestantes === 0) {
        document.getElementById("mensagem").textContent = `❌ Você perdeu! O número secreto era ${numeroSecreto}.`;
        document.getElementById("btnChutar").disabled = true;
        document.getElementById("palpite").disabled = true;
    } else if (palpite < numeroSecreto) {
        document.getElementById("mensagem").textContent = "🔼 O número secreto é maior!";
    } else {
        document.getElementById("mensagem").textContent = "🔽 O número secreto é menor!";
    }

    document.getElementById("tentativasRestantes").textContent = `Tentativas restantes: ${tentativasRestantes}`;
    document.getElementById("palpite").value = "";
});