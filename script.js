document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("formNoticia");
    const mensagem = document.getElementById("mensagem");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            mensagem.textContent = "Notícia publicada com sucesso! (Simulação)";
            mensagem.style.color = "green";

            form.reset();
        });
    }
});
