
const stations = [
  {
    name: "01 · IMPACT LAB", color: "#ff4f9a", items: [
      "Tu atractivo tiene más impacto que cualquier campaña.",
      "¿Siempre eres así de interesante o hoy viniste a impresionar?",
      "La bola dice que alguien aquí quiere tu Instagram.",
      "¿A quién de esta feria le darías una cita?",
      "Tu próxima gran idea podría convertirse en una campaña inolvidable.",
      "¿Quién de aquí te parece más creativo?",
      "¿Qué persona de aquí te parece más atractiva?"
    ]
  },
  {
    name: "02 · VISUAL ART PLAYGROUND", color: "#ff8a36", items: [
      "No existen límites cuando la imaginación toma el control.",
      "Ni el mejor ilustrador podría dibujar una sonrisa como la tuya.",
      "¿Has copiado una idea de Pinterest y esperado que nadie lo note?",
      "Tu ex perdió una obra de arte.",
      "¿Qué persona de aquí te parece más atractiva?"
    ]
  },
  {
    name: "03 · MOTION LAB", color: "#42d9f5", items: [
      "Haces que hasta el tiempo quiera detenerse.",
      "¿Cuántas veces dijiste «lo hago en cinco minutos» y tardaste cinco horas?",
      "Tu crush está esperando que le hables. ¡Muévete!",
      "¿Has fingido que alguien no te importa?",
      "Tienes más química que los colores complementarios."
    ]
  },
  {
    name: "04 · DIGITAL PULSE", color: "#9955f5", items: [
      "Definitivamente eres tendencia.",
      "¿Cuántas horas al día pierdes mirando la pantalla?",
      "Deja de buscar señales: esta bola ya te está hablando.",
      "¿Has revisado el perfil de tu ex esta semana?",
      "Tu presencia acaba de mejorar toda esta exposición."
    ]
  }
];
const categories = [
  {
    name: "FACTO", items: [
      "No te falta talento, te falta dejar de procrastinar.",
      "Tu archivo no está perdido: está mal organizado.",
      "Dices que estás ocupado, pero llevas tres horas en TikTok.",
      "No todo lo que brilla es RGB.",
      "Tu zona de confort ya te está cobrando alquiler.",
      "La belleza sobra; lo que falta es valentía.",
      "Tu «versión final» tiene al menos cinco versiones más.",
      "Guardas más referencias de las que vas a usar en toda tu vida.",
      "Tu batería social dura menos que la de tu celular.",
      "El cliente va a pedir un cambio justo cuando ya exportaste.",
      "Ctrl + Z te ha salvado más veces que cualquier persona.",
      "Tus mejores ideas llegan cuando no tienes dónde anotarlas.",
      "Dices «cinco minutitos más» como si alguien te lo creyera.",
      "Tienes capturas de pantalla que nunca volverás a mirar.",
      "El café no te despierta, solo te hace procrastinar más rápido.",
      "Un buen diseño se nota; uno excelente parece que fue fácil.",
      "Tu escritorio lleno de iconos dice mucho de ti.",
      "Siempre encuentras el error justo después de publicar.",
      "Has escuchado la misma canción tantas veces que ya debería pagarte regalías.",
      "Tu creatividad funciona mejor bajo presión, o eso te gusta creer.",
      "La inspiración no avisa, pero la fecha de entrega sí.",
      "Eres más interesante de lo que muestra tu perfil.",
      "Ya sabes la respuesta; solo quieres que alguien te la confirme.",
      "Hay alguien que revisa tus historias antes que nadie.",
      "Tu estilo habla antes que tú."
    ]
  },
  {
    name: "PREGUNTA INCÓMODA", items: [
      "¿Todavía extrañas a tu ex?",
      "¿A quién de aquí le darías un beso?",
      "¿Has revisado el perfil de alguien en secreto esta semana?",
      "¿Qué persona no soportas, pero finges querer?",
      "¿Te gusta alguien que está presente ahora mismo?",
      "¿Cuál es tu mayor red flag?",
      "¿A quién de aquí invitarías a salir?",
      "¿Cuál es la mentira que más repites?",
      "¿Cuál fue el último mensaje que te arrepentiste de enviar?",
      "¿A quién dejaste en visto a propósito?",
      "¿Qué es lo más vergonzoso que has buscado en internet?",
      "¿Has dicho «ya voy en camino» sin haber salido de casa?",
      "¿Quién fue la última persona que stalkeaste?",
      "¿Alguna vez has enviado un mensaje a la persona equivocada?",
      "¿Cuál es la excusa que más usas para cancelar un plan?",
      "¿Le darías una segunda oportunidad a tu ex?",
      "¿Has fingido que te gustó un regalo?",
      "¿Qué foto de tu galería no le mostrarías a nadie?",
      "¿A quién de aquí te llevarías a una isla desierta?",
      "¿Quién de tu grupo es más probable que llegue tarde?",
      "¿Cuál es la canción que escuchas en secreto?",
      "¿Qué es lo primero que miras en alguien que te gusta?",
      "¿Has tenido un crush con alguien de tu clase o trabajo?",
      "¿Qué app te daría vergüenza que vieran en tu tiempo de pantalla?",
      "¿Has dicho que te encantó un diseño que en realidad te pareció horrible?",
      "¿Cuántas veces has entregado un trabajo a última hora?",
      "¿Cuál es el nombre más raro que le has puesto a un archivo final?",
      "¿Has presentado como tuya una idea que no lo era?",
      "¿Has usado Comic Sans sin arrepentirte?",
      "¿Qué proyecto tuyo esconderías para siempre?",
      "¿Alguna vez culpaste al internet por no entregar a tiempo?",
      "¿Quién de aquí crees que tiene el mejor estilo?"
    ]
  },
  {
    name: "PIROPO", items: [
      "No eres una obra de arte, pero mereces estar en exposición.",
      "Tu sonrisa tiene mejor resolución que cualquier pantalla.",
      "¿Eres edición limitada? Porque no se encuentra alguien como tú todos los días.",
      "No sé qué viniste a exponer, pero te estás robando las miradas.",
      "Si fueras tipografía, serías imposible de ignorar.",
      "Tienes más brillo que un degradado bien hecho.",
      "Si fueras un color, Pantone te nombraría el del año.",
      "Contigo no hace falta filtro.",
      "Eres ese detalle que hace que todo el diseño funcione.",
      "Tu mirada tiene más contraste que el blanco y el negro.",
      "Si fueras un archivo, te guardaría en favoritos.",
      "Combinas con todo, como un buen tono neutro.",
      "Tienes una composición perfecta: no te movería ni un píxel.",
      "Tu energía ilumina más que una pantalla al máximo brillo.",
      "Si fueras un logo, nadie podría olvidarte.",
      "Llegaste y subió el nivel de toda la exposición.",
      "Eres la referencia que todos quisieran guardar.",
      "Tu risa debería venir con derechos de autor.",
      "No necesitas edición, ya vienes en alta calidad.",
      "Si fueras una campaña, ganarías todos los premios.",
      "Tienes un estilo que no se aprende en ningún tutorial.",
      "Eres como una buena paleta de colores: da gusto mirarte.",
      "La bola ha visto muchas cosas bonitas, y tú estás entre las primeras.",
      "Tu presencia tiene más impacto que un titular en mayúsculas.",
      "Hasta la inspiración quisiera conocerte."
    ]
  },
  {
    name: "VERDAD BRUTAL", items: [
      "Mucho potencial, pero poca iniciativa.",
      "No te falta tiempo, te falta organización.",
      "Tu problema no es la falta de inspiración, son las veinte pestañas abiertas.",
      "A veces no necesitas otra oportunidad, necesitas tomar la primera.",
      "No puedes esperar resultados diferentes haciendo siempre lo mismo.",
      "Guardar tutoriales no es lo mismo que aprender.",
      "Tu excusa es muy creativa; ojalá tus bocetos también.",
      "No es bloqueo creativo, es que no has empezado.",
      "Si nadie entiende tu diseño, el problema no es el público.",
      "Esperar el momento perfecto es otra forma de rendirte.",
      "Comparas tu primer intento con el trabajo de alguien con años de práctica.",
      "No te ignoran por mala suerte: aún no muestras lo que haces.",
      "Añadir más efectos no arregla una mala idea.",
      "Pides opinión, pero solo quieres aplausos.",
      "Tu portafolio lleva «en construcción» demasiado tiempo.",
      "Dormir tarde mirando videos no es descansar.",
      "Decir «mañana empiezo» ya es parte de tu rutina.",
      "No necesitas otra libreta nueva, necesitas llenar la que tienes.",
      "A veces el mal cliente eres tú contigo mismo.",
      "Lo que evitas hacer es justo lo que más te haría avanzar.",
      "Querer gustarle a todos te está volviendo genérico.",
      "No estás esperando respuesta, ya te la dio su silencio.",
      "Prometiste dejar de dejar todo para el final… al final.",
      "El talento abre la puerta, pero la constancia te deja dentro.",
      "Si sigues dudando, alguien más hará tu idea."
    ]
  }
];
const orb = document.getElementById("orb"), result = document.getElementById("result");
const stage = document.querySelector(".stage");
const response = document.getElementById("response");
const another = document.getElementById("another"), reset = document.getElementById("reset");
const answerBtn = document.getElementById("answer"), passBtn = document.getElementById("pass");
// Mazo: todas las frases barajadas. Ninguna se repite hasta que hayan salido todas.
let deck = [];
let previous = "";
function pick(arr) {return arr[Math.floor(Math.random() * arr.length)]}
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function buildDeck() {
  const cards = new Map(); // la clave es la frase, así una frase duplicada entra una sola vez
  stations.forEach(station => station.items.forEach(item => cards.set(item, {category: "MENSAJE DE ESTACIÓN", item, station})));
  categories.forEach(c => c.items.forEach(item => cards.set(item, {category: c.name, item, station: pick(stations)})));
  return shuffle([...cards.values()]);
}
function draw() {
  if (deck.length === 0) {
    deck = buildDeck();
    // evita que el mazo nuevo empiece con la última frase mostrada
    if (deck[deck.length - 1].item === previous) {deck.unshift(deck.pop())}
  }
  const card = deck.pop();
  previous = card.item;
  return card;
}
function reveal() {
  orb.classList.remove("shake"); void orb.offsetWidth; orb.classList.add("shake");
  const {category, item, station} = draw();
  document.documentElement.style.setProperty("--glow", station.color);
  result.style.setProperty("--glow", station.color);
  stage.classList.add("revealed");
  result.classList.remove("empty");
  result.innerHTML = `<div class="type">${category}</div><p class="phrase">“${item}”</p><div class="station-name">${station.name}</div>`;
  const isQuestion = category === "PREGUNTA INCÓMODA";
  answerBtn.hidden = !isQuestion; passBtn.hidden = !isQuestion;
  response.textContent = isQuestion ? "La bola espera tu respuesta… si te atreves." : "El oráculo ha hablado. ¿Te atreves con otro?";
  another.textContent = "OTRA REVELACIÓN";
}
function goHome() {
  stage.classList.remove("revealed");
  result.classList.add("empty");
  result.innerHTML = '<div class="type">Tu destino te está esperando</div><p class="phrase">¿Te atreves a descubrirlo?</p><div class="station-name">Toca la bola de cristal</div>';
  response.textContent = ""; another.textContent = "REVELAR MI FACTO";
  answerBtn.hidden = true; passBtn.hidden = true;
  document.documentElement.style.setProperty("--glow", "#9955f5");
}
orb.addEventListener("click", reveal);
another.addEventListener("click", reveal);
answerBtn.addEventListener("click", () => {response.textContent = "¡ESO ES ACTITUD! La verdad te sienta bien. 😎"; answerBtn.hidden = true; passBtn.hidden = true;});
passBtn.addEventListener("click", () => {response.textContent = "El misterio continúa… nadie te juzga. 😉"; answerBtn.hidden = true; passBtn.hidden = true;});
reset.addEventListener("click", goHome);
