const { ipcRenderer } = require('electron');
const clockElement = document.getElementById('clock');
const alarmSound = new Audio('https://www.soundjay.com/buttons/beep-07a.mp3');

// Variável para evitar que o alarme toque várias vezes no mesmo segundo
let alarmeDisparadoNesteMinuto = false;

function updateClock() {
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes();
    const s = now.getSeconds();

    clockElement.innerText = now.toLocaleTimeString();

    // Resetar a trava quando mudar o segundo (para estar pronto para o próximo ciclo)
    if (s !== 0) {
        alarmeDisparadoNesteMinuto = false;
    }

    // Só checamos a lógica no segundo zero
    if (s === 0 && !alarmeDisparadoNesteMinuto) {
        
        // Verifica se já passou das 10:15 hoje
        const jaPassouDas1015 = (h > 10) || (h === 10 && m >= 15);

        if (jaPassouDas1015) {
            // REGRA NOVA: Dispara nos minutos :15 e :45 (intervalo de 30min)
            if (m === 15 || m === 45) {
                triggerAlert();
                alarmeDisparadoNesteMinuto = true;
            }
        } else {
            // REGRA ORIGINAL: Dispara nos minutos :00 e :30
            if (m === 0 || m === 30) {
                triggerAlert();
                alarmeDisparadoNesteMinuto = true;
            }
        }
    }
}

function triggerAlert() {
    alarmSound.play();
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    clockElement.style.color = randomColor;
    
    // Avisa o Main.js para "saltar" a janela
    ipcRenderer.send('alarm-triggered');
    console.log("Alarme disparado às: " + new Date().toLocaleTimeString());
}

setInterval(updateClock, 1000);
updateClock();