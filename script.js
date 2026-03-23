const display = document.getElementById('numero');
const botao = document.getElementById('botao');

let contador = 0;

botao.addEventListener('click', () => {
    contador++;
    display.textContent = contador;
});
