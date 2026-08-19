// Lista de feitiços disponíveis
const feiticos = [
    "✨ Wingardium Leviosa! (Faz objetos levitarem)",
    "⚡ Lumos! (Acende a ponta da varinha)",
    "🛡️ Protego! (Cria um escudo mágico protetor)",
    "🗝️ Alohomora! (Destranca portas fechadas)",
    "🦉 Expecto Patronum! (Conjura um Patrono contra Dementadores)",
    "💥 Expelliarmus! (Desarma o seu oponente)"
];

// Função que sorteia um feitiço e exibe na tela
function conjurarFeitico() {
    // Sorteia um número aleatório com base no tamanho da lista
    const indiceAleatorio = Math.floor(Math.random() * feiticos.length);
    const feiticoSorteado = feiticos[indiceAleatorio];
    
    // Insere o texto sorteado dentro da div de exibição
    document.getElementById("display-feitico").innerText = feiticoSorteado;
}

// Aguarda o HTML carregar e adiciona o evento de clique ao botão
document.addEventListener("DOMContentLoaded", () => {
    const botao = document.getElementById("btn-conjurar");
    botao.addEventListener("click", conjurarFeitico);
});