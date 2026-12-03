// src/data/ejercicios.js
// Biblioteca de ejercicios: fichas armadas con lo que Flavio publica en cada video de su canal.
// Solo se cargan los datos que el propio video declara (espacio y duración, cuando los dice).

export const CATEGORIAS = [
  { id: "posesion", es: "Posesión", en: "Possession", pt: "Posse" },
  { id: "progresion", es: "Progresión", en: "Progression", pt: "Progressão" },
  { id: "finalizacion", es: "Finalización", en: "Finishing", pt: "Finalização" },
  { id: "presion", es: "Presión y tras pérdida", en: "Pressing and after losing it", pt: "Pressão e pós-perda" },
  { id: "defensa", es: "Organización defensiva", en: "Defensive organization", pt: "Organização defensiva" },
];

export const FORMATOS = [
  { id: "reducido", es: "Juego reducido", en: "Small-sided", pt: "Jogo reduzido" },
  { id: "medio", es: "Espacio medio", en: "Medium-sided", pt: "Espaço médio" },
  { id: "real", es: "11 vs 11", en: "11 v 11", pt: "11 x 11" },
];

export const EJERCICIOS = [
  {
    id: "O_WrloToyWc", cats: ["progresion", "finalizacion"], formato: "medio", contexto: "Águilas Doradas",
    titulo: { es: "Juego de progresiones en tres zonas", en: "Progression game in three zones", pt: "Jogo de progressões em três zonas" },
    jugadores: { es: "Tres zonas iguales", en: "Three equal zones", pt: "Três zonas iguais" },
    objetivo: {
      es: "Progresar con el balón a través de tres zonas usando la superioridad que aparece en cada una, con la definición como objetivo final.",
      en: "Progress with the ball through three zones using the superiority that appears in each one, with finishing as the final goal.",
      pt: "Progredir com a bola por três zonas usando a superioridade que aparece em cada uma, com a finalização como objetivo final.",
    },
    consignas: {
      es: ["Interpretar el contexto e identificar la ventaja", "Avanzar con pelota dominada", "Conectar la lectura táctica con la acción técnica"],
      en: ["Read the context and spot the advantage", "Advance with the ball under control", "Link tactical reading with technical execution"],
      pt: ["Interpretar o contexto e identificar a vantagem", "Avançar com a bola dominada", "Conectar a leitura tática com a ação técnica"],
    },
  },
  {
    id: "xPv41epzLFY", cats: ["posesion", "finalizacion"], formato: "medio", contexto: "Sesión de entrenamiento",
    titulo: { es: "Juego reducido 8 vs 8 + comodines: primero elaborar, después atacar", en: "8 v 8 + floaters: build first, then attack", pt: "Jogo reduzido 8 x 8 + coringas: primeiro elaborar, depois atacar" },
    jugadores: { es: "8 vs 8 + comodines", en: "8 v 8 + floaters", pt: "8 x 8 + coringas" },
    espacio: "40 × 40 m", duracion: "18 min",
    objetivo: {
      es: "Trabajar la tenencia, los apoyos y reconocer el momento adecuado para atacar. El objetivo no es tener la pelota: es saber qué hacer con ella.",
      en: "Work on keeping the ball, support play and recognizing the right moment to attack. The aim is not to have the ball, but to know what to do with it.",
      pt: "Trabalhar a posse, os apoios e reconhecer o momento certo de atacar. O objetivo não é ter a bola: é saber o que fazer com ela.",
    },
    consignas: {
      es: ["Posesión → elaboración → ataque → finalización", "Apoyos constantes al poseedor", "Orientación físico-técnica"],
      en: ["Possession → build-up → attack → finishing", "Constant support for the ball carrier", "Physical-technical orientation"],
      pt: ["Posse → elaboração → ataque → finalização", "Apoios constantes ao portador", "Orientação físico-técnica"],
    },
  },
  {
    id: "k_HGcEj8dgk", cats: ["posesion", "progresion", "finalizacion"], formato: "medio", contexto: "Águilas Doradas",
    titulo: { es: "Superioridad numérica + finalización", en: "Numerical superiority + finishing", pt: "Superioridade numérica + finalização" },
    jugadores: { es: "9 vs 9 + 3, con 4 arcos; después trabajo por líneas", en: "9 v 9 + 3 with 4 goals; then unit work", pt: "9 x 9 + 3 com 4 gols; depois trabalho por linhas" },
    objetivo: {
      es: "Del juego reducido al ataque organizado: conservar con superioridad, progresar mediante el tercer hombre, atacar por banda y finalizar tras circulación.",
      en: "From small-sided play to organized attack: keep the ball with superiority, progress through the third man, attack down the flanks and finish after circulation.",
      pt: "Do jogo reduzido ao ataque organizado: conservar com superioridade, progredir pelo terceiro homem, atacar pelos lados e finalizar após circulação.",
    },
    consignas: {
      es: ["Conservación con superioridad numérica", "Progresión con tercer hombre", "Ataques por banda", "Finalización tras circulación"],
      en: ["Keep the ball with numerical superiority", "Progress through the third man", "Attacks down the flanks", "Finish after circulation"],
      pt: ["Conservação com superioridade numérica", "Progressão pelo terceiro homem", "Ataques pelos lados", "Finalização após circulação"],
    },
  },
  {
    id: "y3MjYhvw5eQ", cats: ["posesion", "presion"], formato: "reducido", contexto: "Sesión de entrenamiento",
    titulo: { es: "Juego reducido 3 vs 3 + comodín", en: "3 v 3 + floater small-sided game", pt: "Jogo reduzido 3 x 3 + coringa" },
    jugadores: { es: "3 vs 3 + 3 vs 3 con comodín", en: "3 v 3 + 3 v 3 with a floater", pt: "3 x 3 + 3 x 3 com coringa" },
    objetivo: {
      es: "Interpretar el juego, transitar rápido y generar soluciones colectivas de forma constante.",
      en: "Read the game, transition quickly and constantly create collective solutions.",
      pt: "Interpretar o jogo, fazer transições rápidas e gerar soluções coletivas o tempo todo.",
    },
    consignas: {
      es: ["Comunicación entre compañeros", "Toma de decisiones rápida", "Transiciones inmediatas"],
      en: ["Communication between teammates", "Quick decision-making", "Immediate transitions"],
      pt: ["Comunicação entre companheiros", "Tomada de decisão rápida", "Transições imediatas"],
    },
  },
  {
    id: "YkG_H4IG8UI", cats: ["posesion", "progresion", "finalizacion"], formato: "medio", contexto: "Juego posicional",
    titulo: { es: "Circulación, elaboración y finalización", en: "Circulation, build-up and finishing", pt: "Circulação, elaboração e finalização" },
    jugadores: { es: "Dos juegos reducidos; el segundo en 4 cuadrados (8 vs 8)", en: "Two small-sided games; the second in 4 squares (8 v 8)", pt: "Dois jogos reduzidos; o segundo em 4 quadrados (8 x 8)" },
    objetivo: {
      es: "Cada pase con una intención y cada movimiento generando una ventaja: circulación, juego posicional y elaboración hasta finalizar.",
      en: "Every pass with an intention and every movement creating an advantage: circulation, positional play and build-up through to the finish.",
      pt: "Cada passe com uma intenção e cada movimento gerando uma vantagem: circulação, jogo posicional e elaboração até finalizar.",
    },
    consignas: {
      es: ["Apoyos permanentes", "Cambios de orientación", "Movilidad constante", "Superioridad numérica"],
      en: ["Permanent support", "Switches of play", "Constant movement", "Numerical superiority"],
      pt: ["Apoios permanentes", "Mudanças de orientação", "Mobilidade constante", "Superioridade numérica"],
    },
  },
  {
    id: "Erv5FQXFfSM", cats: ["finalizacion", "presion"], formato: "reducido", contexto: "Sesión de entrenamiento",
    titulo: { es: "Ataques vs defensas 5 vs 3: superioridad ofensiva", en: "Attack vs defense 5 v 3: attacking superiority", pt: "Ataque x defesa 5 x 3: superioridade ofensiva" },
    jugadores: { es: "5 vs 3", en: "5 v 3", pt: "5 x 3" },
    objetivo: {
      es: "Situaciones ofensivas con ventaja para decidir rápido, ser precisos y eficaces cerca del arco.",
      en: "Attacking situations with an advantage to decide quickly and be precise and effective near goal.",
      pt: "Situações ofensivas com vantagem para decidir rápido e ser precisos e eficazes perto do gol.",
    },
    consignas: {
      es: ["Aprovechar la superioridad numérica", "Circular con precisión", "Finalizar con eficacia", "Reaccionar ante la recuperación rival"],
      en: ["Exploit the numerical superiority", "Move the ball accurately", "Finish effectively", "React when the opponent wins it back"],
      pt: ["Aproveitar a superioridade numérica", "Circular com precisão", "Finalizar com eficácia", "Reagir à recuperação adversária"],
    },
  },
  {
    id: "aU1NlmycmM4", cats: ["posesion", "finalizacion"], formato: "medio", contexto: "Águilas Doradas",
    titulo: { es: "Consignas del modelo: juego reducido 8 vs 8", en: "Model instructions: 8 v 8", pt: "Instruções do modelo: jogo reduzido 8 x 8" },
    jugadores: { es: "8 vs 8", en: "8 v 8", pt: "8 x 8" },
    objetivo: {
      es: "Completar 10 pases aplicando las consignas del modelo para habilitar el ataque y finalizar en el arco rival.",
      en: "Complete 10 passes applying the model's instructions to open up the attack and finish on the opposing goal.",
      pt: "Completar 10 passes aplicando as instruções do modelo para habilitar o ataque e finalizar no gol adversário.",
    },
    consignas: {
      es: ["Desmarque después del pase", "Tercer hombre y triangulaciones", "Doble pared", "Escanear antes de recibir"],
      en: ["Move after passing", "Third man and triangles", "Double one-two", "Scan before receiving"],
      pt: ["Desmarque depois do passe", "Terceiro homem e triangulações", "Tabela dupla", "Escanear antes de receber"],
    },
  },
  {
    id: "MQFYvmzpVOs", cats: ["progresion", "presion"], formato: "real", contexto: "Águilas Doradas",
    titulo: { es: "Juego de progresión estructural 11 vs 11", en: "Structural progression game 11 v 11", pt: "Jogo de progressão estrutural 11 x 11" },
    jugadores: { es: "11 vs 11", en: "11 v 11", pt: "11 x 11" },
    objetivo: {
      es: "Entrenar la progresión ofensiva del equipo en su estructura completa.",
      en: "Train the team's attacking progression in its full structure.",
      pt: "Treinar a progressão ofensiva da equipe em sua estrutura completa.",
    },
    consignas: {
      es: ["Recibir entre líneas", "Encontrar espacios libres", "Progresar con criterio", "Reaccionar tras la pérdida"],
      en: ["Receive between the lines", "Find free space", "Progress with judgment", "React after losing the ball"],
      pt: ["Receber entre linhas", "Encontrar espaços livres", "Progredir com critério", "Reagir após a perda"],
    },
  },
  {
    id: "Wn5bNXwuu2I", cats: ["posesion", "presion"], formato: "reducido", contexto: "Pretemporada · Águilas Doradas",
    titulo: { es: "Juego de posesión 4 vs 3 + 2", en: "Possession game 4 v 3 + 2", pt: "Jogo de posse 4 x 3 + 2" },
    jugadores: { es: "4 vs 3 + 2", en: "4 v 3 + 2", pt: "4 x 3 + 2" },
    objetivo: {
      es: "Relacionar la organización ofensiva con la presión inmediata tras pérdida.",
      en: "Connect attacking organization with immediate pressing after losing the ball.",
      pt: "Relacionar a organização ofensiva com a pressão imediata pós-perda.",
    },
    consignas: {
      es: ["Mantener la posesión", "Crear líneas de pase", "Coordinar la presión", "Recuperar rápido"],
      en: ["Keep possession", "Create passing lanes", "Coordinate the press", "Win it back quickly"],
      pt: ["Manter a posse", "Criar linhas de passe", "Coordenar a pressão", "Recuperar rápido"],
    },
  },
  {
    id: "yiE9CGtAq40", cats: ["posesion", "progresion"], formato: "medio", contexto: "Águilas Doradas",
    titulo: { es: "Cómo entrenar la posesión y la progresión", en: "How to train possession and progression", pt: "Como treinar a posse e a progressão" },
    jugadores: { es: "Pases progresivos; después 10 vs 10 en 4 cuadrados con 4 arcos", en: "Progressive passing; then 10 v 10 in 4 squares with 4 goals", pt: "Passes progressivos; depois 10 x 10 em 4 quadrados com 4 gols" },
    objetivo: {
      es: "Filtrar pases entre líneas, conectar con los pivotes, circular, cambiar la orientación y finalizar en el arco que indica el entrenador.",
      en: "Play passes between the lines, connect with the pivots, circulate, switch play and finish on the goal the coach calls.",
      pt: "Filtrar passes entre linhas, conectar com os volantes, circular, mudar a orientação e finalizar no gol indicado pelo treinador.",
    },
    consignas: {
      es: ["Pases entre líneas", "Conectar con los pivotes", "Cambios de orientación", "Progresión colectiva"],
      en: ["Passes between the lines", "Connect with the pivots", "Switches of play", "Collective progression"],
      pt: ["Passes entre linhas", "Conectar com os volantes", "Mudanças de orientação", "Progressão coletiva"],
    },
  },
  {
    id: "fWKm9ZGOC7k", cats: ["defensa", "presion", "progresion"], formato: "real", contexto: "Águilas Doradas",
    titulo: { es: "Tarea en 3 zonas: defender, recuperar y volver a jugar", en: "3-zone drill: defend, win it back and play again", pt: "Tarefa em 3 zonas: defender, recuperar e voltar a jogar" },
    jugadores: { es: "Partido en tres zonas, posicionamientos 4-3-3 y 4-2-1-3", en: "Match in three zones, 4-3-3 and 4-2-1-3 shapes", pt: "Partida em três zonas, posicionamentos 4-3-3 e 4-2-1-3" },
    objetivo: {
      es: "Entrenar ataque y defensa en una misma tarea: defender por zonas, recuperar, mantener cinco pases y volver a atacar.",
      en: "Train attack and defense in one drill: defend zonally, win the ball, keep five passes and attack again.",
      pt: "Treinar ataque e defesa na mesma tarefa: defender por zonas, recuperar, manter cinco passes e voltar a atacar.",
    },
    consignas: {
      es: ["Defender por zonas", "Tras recuperar, cinco pases", "Ocupar espacios y generar líneas de pase", "Progresar y atacar"],
      en: ["Defend zonally", "After winning it, five passes", "Occupy space and create passing lanes", "Progress and attack"],
      pt: ["Defender por zonas", "Após recuperar, cinco passes", "Ocupar espaços e gerar linhas de passe", "Progredir e atacar"],
    },
  },
  {
    id: "4CTMSKYRt1E", cats: ["presion", "posesion"], formato: "medio", contexto: "Sesión de entrenamiento",
    titulo: { es: "Pressing + tenencia + superioridades: 4 zonas para atacar", en: "Pressing + possession + superiorities: 4 zones to attack", pt: "Pressing + posse + superioridades: 4 zonas para atacar" },
    jugadores: { es: "Dos tareas: pressing con pase de seguridad; después 4 zonas", en: "Two drills: pressing with a safety pass; then 4 zones", pt: "Duas tarefas: pressing com passe de segurança; depois 4 zonas" },
    objetivo: {
      es: "Presionar a alta intensidad y reconocer y aprovechar las superioridades en cada zona para poder atacar.",
      en: "Press at high intensity and recognize and exploit the superiority in each zone in order to attack.",
      pt: "Pressionar em alta intensidade e reconhecer e aproveitar as superioridades em cada zona para poder atacar.",
    },
    consignas: {
      es: ["Presionar y recuperar", "Pase de seguridad tras recuperar", "Encontrar la superioridad en cada zona", "Asociarse y atacar"],
      en: ["Press and win it back", "Safety pass after winning it", "Find the superiority in each zone", "Combine and attack"],
      pt: ["Pressionar e recuperar", "Passe de segurança após recuperar", "Encontrar a superioridade em cada zona", "Associar-se e atacar"],
    },
  },
];
