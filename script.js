const musica = document.getElementById("musica");
const texto = document.getElementById("texto");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// FRASES PERSONALIZADAS
const frases_personales = [
[0, "Hola..."],
[2000, "Quiero mostrarte algo"],
[5000, "Escucha esta canción"],
[7000, "Porque describe exactamente lo que siento por ti 💗"]
];

// FRASES CANCIÓN (COPIA EXACTA)
const frases_cancion = [
[11000, "Desde"],
[12000, "El día en que te vi"],
[13000, "Sentí como que ya te conocía"],
[17000, "Un minuto fue suficiente"],
[21000, "Y ya sentía QUERERTE"],

[23000, "Me ENCANTA que seas tan ocurrente"],
[25000, "De repente dices cosas que me VUELAN la mente simplemente"],
[29000, "Pero siempre estás PRESENTE"],
[34000, "Aunque NO PUEDA VERTE"],

[37000, "De locura casi estamos igual"],
[42000, "De un día a otro me volví tu MEGA FAN"],

[47000, "Y YA ERES MI PERSONA FAVORITA"],
[50000, "CADA MINUTO A TU LADO ES GENIAL"],
[53000, "Y NO HAY NADIE EN EL MUNDO MUNDIAL"],
[56000, "QUE AME MÁS QUE ESTAR CONTIGO"],
[59000, "CADA MOMENTO LO HACES ESPECIAL"],

[63000, "TÚ ERES MI PERSONA FAVORITA"],
[66000, "Y AUNQUE NO SIEMPRE LO ANDO DICIENDO"],
[68000, "ES BUEN MOMENTO DE DECIRTE QUE TE QUIERO"],
[71000, "Te quiero, TE QUIERO Y SIEMPRE ASI SERÁ"],

[80000, "Creo..."],
[82000, "Que por más que pase y pase el tiempo..."],
[85000, "Aunque llueva o truene..."],
[87000, "Nunca pasará lo NUESTRO"],
[91000, "Al menos eso SIENTO"],

[93000, "De LOCURA, casi estamos igual"],
[99000, "De un día a otro, me volví TU MEGA FAN"],

[104000, "Y ya eres mi persona FAVORITA"],
[107000, "Cada minuto a tu LADO es GENIAL"],
[110000, "Y no hay NADIE en el MUNDO MUNDIAL"],
[113000, "Que AME más que ESTAR CONTIGO"],
[116000, "Cada momento lo haces ESPECIAL"],

[119000, "Tú eres MI persona FAVORITA"],
[123000, "Y aunque no siempre lo ando diciendo"],
[125000, "Es buen momento de decirte que TE QUIERO (TE AMO)"],
[130000, "De decirte que TE QUIEROOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO"],

[134000, "Apareciste justamenteeee"],
[137000, "Cuando ya estaba listo para QUERERTEE"],
[141000, "¡Qué suerteeee!"],
[142000, "Cómo te fui a encontraaaaaaaaaaar"],

[145000, "Y ya ERES mi persona FAVORITA"],
[148000, "Cada minuto a tu LADO ES GENIAL"],
[150000, "Y no hay NADIE en el mundo mundial"],
[153000, "Que ame más que ESTAR CONTIGO"],
[157000, "Cada momento lo haces ESPECIAAAAAL"],

[160000, "Tú ERES MI PERSONA FAVORITAAA"],
[163000, "Y aunque no siempre lo ando diciendo"],
[166000, "Es buen momento de decirte que TE QUIERO"],
[169000, "Te QUIERO (te amoooooooOoOOoOO)"],

[174000, "Y siempre así será"],
[180000, "Y siempre así será"],
];

// UNIR TODO
const frases = [...frases_personales, ...frases_cancion];

// EFECTO ESCRITURA
function escribir(frase) {
    texto.innerHTML = "";
    let i = 0;

    let intervalo = setInterval(() => {
        texto.innerHTML += frase[i];
        i++;
        if (i >= frase.length) clearInterval(intervalo);
    }, 40);
}

// CORAZONES
let corazones = [];

function crearCorazon() {
    corazones.push({
        x: Math.random() * canvas.width,
        y: canvas.height,
        size: Math.random() * 20 + 10,
        speed: Math.random() * 2 + 1
    });
}

function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    corazones.forEach(c => {
        ctx.fillStyle = "#ff69b4";
        ctx.font = c.size + "px Arial";
        ctx.fillText("♥", c.x, c.y);
        c.y -= c.speed;

        if (c.y < 0) {
            c.y = canvas.height;
            c.x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(animar);
}

// INICIAR
function iniciar() {

    musica.volume = 0;
    musica.play();

    let vol = 0;
    let fade = setInterval(() => {
        if (vol < 1) {
            vol += 0.02;
            musica.volume = vol;
        } else {
            clearInterval(fade);
        }
    }, 200);

    frases.forEach(([tiempo, frase]) => {
        setTimeout(() => escribir(frase), tiempo);
    });

    setInterval(crearCorazon, 500);
    animar();
}

// IMPORTANTE
document.body.addEventListener("click", iniciar);