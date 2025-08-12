let herois = [
  { nome: "Artemis", xp: 7320 },
  { nome: "Thagos", xp: 950 },
  { nome: "Horse", xp: 10500 },
  { nome: "Zebu", xp: 4200 }
];

for (let i = 0; i < herois.length; i++) {
  let xp = herois[i].xp;
  let nivel = "";

  if (xp < 1000) {
    nivel = "Ferro";
  } else if (xp <= 2000) {
    nivel = "Bronze";
  } else if (xp <= 5000) {
    nivel = "Prata";
  } else if (xp <= 7000) {
    nivel = "Ouro";
  } else if (xp <= 8000) {
    nivel = "Platina";
  } else if (xp <= 9000) {
    nivel = "Ascendente";
  } else if (xp <= 10000) {
    nivel = "Imortal";
  } else {
    nivel = "Radiante";
  }

  console.log(`O Herói de nome ${herois[i].nome} está no nível de ${nivel}`);
}