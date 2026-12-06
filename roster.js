// =====================================================
//  UNIBOX ROSTER - banco de personagens
//  Cada bloco = UM jogo + a lista de personagens jogáveis dele.
//  O link para abrir o jogo vem do pins.js: "jogo" precisa ter o MESMO título que está lá.
//  O mesmo personagem em vários jogos é juntado automaticamente (pelo nome ou por "alias").
// =====================================================
//
//  (Este arquivo só ADICIONA blocos ao ELENCO. Você pode criar outros arquivos de dados
//   e incluí-los no roster.html, ex.: roster-gmod.js.)
//
//  Campos do bloco:
//    jogo      título EXATO do jogo no pins.js (ou use "link" para abrir direto)
//    universo  franquia dos personagens (Naruto, DC, Marvel...). Pode ser trocado por personagem.
//    tipo      "oficial" (padrão) ou "mod"
//    nota      texto opcional (ex.: nome do mod, DLC)
//    link      opcional: link próprio, se o jogo não estiver no pins.js
//    itens     lista de personagens: "Nome" ou { nome, alias: [], versao, nota, universo, tipo, icone }
//              icone = link de uma imagem do personagem (opcional; sem ele aparece o ícone padrão)
//
//  Exemplo de mod (personagem que só existe com mod):
//    { jogo: "Grand Theft Auto V", universo: "DC", tipo: "mod", nota: "Mod: nome do mod", itens: ["Red Death"] }

ELENCO.push(
  // ---------------- Naruto ----------------
  { jogo: "Naruto Shippuden: Ultimate Ninja Storm 4", universo: "Naruto", itens: [
    { nome: "Naruto Uzumaki", alias: ["Naruto"] },
    { nome: "Sasuke Uchiha", alias: ["Sasuke"] },
    { nome: "Sakura Haruno", alias: ["Sakura"] },
    { nome: "Kakashi Hatake", alias: ["Kakashi"] },
    { nome: "Minato Namikaze", alias: ["Minato", "Quarto Hokage"] },
    "Jiraiya", "Tsunade", "Orochimaru",
    { nome: "Itachi Uchiha", alias: ["Itachi"] },
    { nome: "Madara Uchiha", alias: ["Madara"] },
    { nome: "Obito Uchiha", alias: ["Obito", "Tobi"] },
    { nome: "Pain", alias: ["Nagato"] },
    "Gaara",
    { nome: "Hinata Hyuga", alias: ["Hinata"] },
    { nome: "Neji Hyuga", alias: ["Neji"] },
    "Rock Lee", "Tenten",
    { nome: "Shikamaru Nara", alias: ["Shikamaru"] },
    { nome: "Ino Yamanaka", alias: ["Ino"] },
    { nome: "Choji Akimichi", alias: ["Choji"] },
    { nome: "Kiba Inuzuka", alias: ["Kiba"] },
    { nome: "Shino Aburame", alias: ["Shino"] },
    "Temari", "Kankuro", "Killer Bee",
    "Deidara", "Sasori",
    { nome: "Kisame Hoshigaki", alias: ["Kisame"] },
    "Kakuzu", "Hidan", "Konan",
    { nome: "Might Guy", alias: ["Guy", "Gai"] },
    { nome: "Asuma Sarutobi", alias: ["Asuma"] },
    { nome: "Kurenai Yuhi", alias: ["Kurenai"] },
    "Yamato", "Sai",
    { nome: "Hashirama Senju", alias: ["Hashirama"] },
    { nome: "Tobirama Senju", alias: ["Tobirama"] },
    { nome: "Hiruzen Sarutobi", alias: ["Hiruzen", "Terceiro Hokage"] },
    { nome: "Mei Terumi", alias: ["Mei"] },
    "Onoki",
    { nome: "Zabuza Momochi", alias: ["Zabuza"] },
    "Haku",
    { nome: "Kaguya Otsutsuki", alias: ["Kaguya"] },
    { nome: "Boruto Uzumaki", alias: ["Boruto"], nota: "DLC Road to Boruto" },
    { nome: "Sarada Uchiha", alias: ["Sarada"], nota: "DLC Road to Boruto" },
    { nome: "Mitsuki", nota: "DLC Road to Boruto" }
  ] },

  // ---------------- DC / Batman ----------------
  { jogo: "Batman: Arkham Knight", universo: "DC", itens: [
    { nome: "Batman", alias: ["Bruce Wayne"] },
    { nome: "Nightwing", alias: ["Dick Grayson"] },
    { nome: "Robin", alias: ["Tim Drake"], versao: "Tim Drake" },
    { nome: "Catwoman", alias: ["Selina Kyle"] },
    { nome: "Harley Quinn", nota: "DLC" },
    { nome: "Batgirl", alias: ["Barbara Gordon"], nota: "DLC" },
    { nome: "Red Hood", alias: ["Jason Todd"], nota: "DLC" }
  ] },
  { jogo: "Grand Theft Auto V", universo: "DC", tipo: "mod", nota: "Mod no GTA V (preencha o nome do mod)", itens: [
    { nome: "Red Death", alias: ["The Red Death"] }
  ] },

  // ---------------- Marvel ----------------
  { jogo: "Marvel's Spider-Man", universo: "Marvel", itens: [
    { nome: "Peter Parker", alias: ["Spider-Man", "Homem-Aranha"] },
    { nome: "Mary Jane Watson", alias: ["MJ"] },
    { nome: "Miles Morales" }
  ] },
  { jogo: "Marvel's Spider-Man: Miles Morales", universo: "Marvel", itens: [
    { nome: "Miles Morales" },
    { nome: "Peter Parker", alias: ["Spider-Man", "Homem-Aranha"], nota: "trechos jogáveis" }
  ] },

  // ---------------- Plants vs. Zombies ----------------
  { jogo: "Plants vs. Zombies: Garden Warfare 2", universo: "Plants vs. Zombies", itens: [
    "Peashooter", "Sunflower", "Cactus", "Chomper", "Kernel Corn", "Citron", "Rose", "Snapdragon",
    "Foot Soldier", "Engineer", "Scientist", "All-Star", "Imp", "Super Brainz", "Captain Deadbeard"
  ] },

  // ---------------- Left 4 Dead ----------------
  { jogo: "Left 4 Dead 2", universo: "Left 4 Dead", itens: [
    "Coach", "Ellis", "Nick", "Rochelle",
    { nome: "Bill", nota: "campanha The Passing" }, { nome: "Francis", nota: "campanha The Passing" },
    { nome: "Louis", nota: "campanha The Passing" }, { nome: "Zoey", nota: "campanha The Passing" }
  ] },

  // ---------------- GTA ----------------
  { jogo: "Grand Theft Auto V", universo: "GTA", itens: [
    { nome: "Michael De Santa", alias: ["Michael"] },
    { nome: "Franklin Clinton", alias: ["Franklin"] },
    { nome: "Trevor Philips", alias: ["Trevor"] }
  ] },

  // ---------------- Cuphead ----------------
  { jogo: "Cuphead", universo: "Cuphead", itens: [
    "Cuphead", "Mugman", { nome: "Ms. Chalice", nota: "DLC The Delicious Last Course" }
  ] },

  // ---------------- Mario ----------------
  { jogo: "Super mario 3d world", universo: "Mario", itens: [
    "Mario", "Luigi", { nome: "Princess Peach", alias: ["Peach"] }, "Toad", "Rosalina"
  ] },
  { jogo: "New Super Mario Bros U Wii U", universo: "Mario", itens: [
    "Mario", "Luigi", "Yellow Toad", "Blue Toad", "Toadette", "Nabbit"
  ] },

  // ---------------- Sonic ----------------
  { jogo: "Sonic X Shadow Generations PC AND EMU", universo: "Sonic", itens: [
    { nome: "Sonic the Hedgehog", alias: ["Sonic"], versao: "Moderno" },
    { nome: "Sonic the Hedgehog", alias: ["Sonic"], versao: "Clássico" },
    { nome: "Shadow the Hedgehog", alias: ["Shadow"] }
  ] },

  // ---------------- Crash ----------------
  { jogo: "Crash Bandicoot 4: It's About Time", universo: "Crash Bandicoot", itens: [
    { nome: "Crash Bandicoot", alias: ["Crash"] }, { nome: "Coco Bandicoot", alias: ["Coco"] },
    "Tawna", "Dingodile", { nome: "Neo Cortex", alias: ["Dr. Neo Cortex"] }
  ] },

  // ---------------- Minecraft ----------------
  { jogo: "Minecraft (and mods )", universo: "Minecraft", itens: ["Steve", "Alex"] },

  // ---------------- Dragon Ball (roster base; a versão "Modded" pode ter mais) ----------------
  { jogo: "Dbz budokai tenkaichi 3 Modded", universo: "Dragon Ball", itens: [
    { nome: "Goku", alias: ["Son Goku"] }, "Vegeta", { nome: "Gohan", alias: ["Son Gohan"] }, "Piccolo", "Krillin",
    "Trunks", "Goten", "Gotenks", "Vegito", "Gogeta", "Frieza", "Cell", "Majin Buu", "Broly",
    "Android 18", "Android 17", "Android 16", "Nappa", "Raditz", "Captain Ginyu", "Zarbon", "Dodoria", "Recoome",
    "Yamcha", { nome: "Tien Shinhan", alias: ["Tien"] }, "Master Roshi", { nome: "Mr. Satan", alias: ["Hercule"] },
    "Bardock", "Turles", "Cooler", "Janemba", "Omega Shenron", "Videl", "Pan", "Dabura"
  ] }
);
