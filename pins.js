// =====================================================
//  UNIBOX MAP - dados (gerado a partir de PC_installed_ready_to_play_INSTALLED.csv)
//  Edite só este arquivo para adicionar mapas e jogos.
// =====================================================

// MAPAS: cada mapa é uma imagem pelo LINK (imagem: "https://...").
//   gerar: "fantasia"  -> o site DESENHA um mapa de fantasia sozinho quando "imagem" está vazia.
//   semente            -> define qual mundo é gerado (use o botão 🎲 no site para sortear e copie o número).
//   Se "imagem" tiver um link, ele é usado no lugar do mapa gerado.
//   Sem imagem e sem gerar: aparece um mapa provisório (grade escura).
const MAPAS = {
  mundi:     { nome: "Mundo (Unibox Earth 01)", imagem: "https://upload.wikimedia.org/wikipedia/commons/8/83/Equirectangular_projection_SW.jpg" },
  terra02:   { nome: "Unibox Fictional Earth 02 (alienígena/fantasia)", gerar: "fantasia", semente: "t49", imagem: "" },
  ooo:       { nome: "Land of Ooo", gerar: "fantasia", semente: "o329", imagem: "" },
  galaxia:   { nome: "Mapa Galáctico (Via Láctea)", imagem: "https://commons.wikimedia.org/wiki/Special:FilePath/Artist%27s_impression_of_the_Milky_Way_(updated_-_annotated).jpg?width=3000" }, // NASA/JPL-Caltech/ESO/R. Hurt (Wikimedia Commons)
  galaxia02: { nome: "Galaxy 02 (Star Wars)", imagem: "" },                            // COLE AQUI o link da imagem
  pendentes: { nome: "Sem lugar definido", imagem: "" }
};

// CATEGORIAS: de onde vem o jogo. A cor é a cor do pin. Pin sem "cat" = "pc".
// Quando o mesmo lugar tem jogos de categorias diferentes, aparece um pin de cada cor lado a lado.
const CATEGORIAS = {
  pc:     { nome: "Jogos no PC", cor: "#7c5cff" },
  roblox: { nome: "Roblox (servidor)", cor: "#ff5a36" }
};

// PINS: x e y são PORCENTAGENS (0-100) da imagem (x: esquerda→direita, y: cima→baixo).
// Pins com o MESMO "nome" (lugar), mapa e categoria viram UM marcador com a lista de jogos.
// Para mover um jogo: use o "Modo coordenadas" no site e troque o x/y (e o mapa) aqui.
const PINS = [
  // --- mundi: Gotham City ---
  {"nome": "Gotham City", "mapa": "mundi", "x": 31.7, "y": 24.7, "jogo": "Batman: Arkham Knight", "link": "com.epicgames.launcher://apps/e5e30c728f1947759251eb5283ffa6e3%3A281504e8e6e44b5dab3a072f9ee21c21%3ACowbird?action=launch&silent=true", "capa": "https://cdn2.steamgriddb.com/grid/33e439b1bfe0ea579c013eea5d8e6d32.png", "tags": ["batman arkham knight"]},
  {"nome": "Gotham City", "mapa": "mundi", "x": 31.7, "y": 24.7, "jogo": "Batman: Arkham Origins", "link": "steam://rungameid/209000", "capa": "https://shared.steamstatic.com/store_item_assets/steam/apps/209000/library_600x900_2x.jpg?t=1746562440", "tags": ["batman arkham origins"]},
  {"nome": "Gotham City", "mapa": "mundi", "x": 31.7, "y": 24.7, "jogo": "LEGO Batman 3", "link": "playnite://playnite/start/342ed179-74e3-4732-a0a3-37840ab93716", "capa": "https://cdn2.steamgriddb.com/grid/703760625915a48465b41e2df857c500.png"},
  {"nome": "Gotham City", "mapa": "mundi", "x": 31.7, "y": 24.7, "jogo": "LEGO Batman: Legacy of the Dark Knight", "link": "playnite://playnite/start/fef6f047-7650-41d7-8b57-91afe1def166", "capa": "https://s.pacn.ws/1/p/1eb/lego-batman-legacy-of-the-dark-knight-905629.7.jpg?v=t7azn5", "tags": ["lego batman legacy of the dark knight"]},
  {"nome": "Gotham City", "mapa": "mundi", "x": 31.7, "y": 24.7, "jogo": "LEGO DC Super-Villains", "link": "playnite://playnite/start/4f795d42-82b6-4485-b14f-f491d13447a3", "capa": "https://cdn2.steamgriddb.com/grid/57d33ca31ef6467b3544c167a9c017d1.jpg", "tags": ["lego dc supervillains"]},
  {"nome": "Gotham City", "mapa": "mundi", "x": 31.7, "y": 24.7, "cat": "roblox", "jogo": "Batman Roleplay Game (BatCave)", "link": "https://www.roblox.com/share?code=462287e13227124ca29844b5ca195de5&type=ExperienceDetails&stamp=1753761637234", "capa": "https://tr.rbxcdn.com/180DAY-18ef0d1135e4b789a2e07f43002bebe9/500/280/Image/Jpeg/noFilter"},
  {"nome": "Gotham City", "mapa": "mundi", "x": 31.7, "y": 24.7, "cat": "roblox", "jogo": "BatCave", "link": "roblox://experiences/start?placeId=16330248665", "web": "https://www.roblox.com/games/16330248665", "capa": "https://tr.rbxcdn.com/180DAY-bb2e6ffe07c4af239823490292e6ae13/500/280/Image/Jpeg/noFilter"},
  // --- mundi: Bellwood ---
  {"nome": "Bellwood", "mapa": "mundi", "x": 25.7, "y": 26.7, "jogo": "Ben Ultimate Alien Cosmic Destruction", "link": "playnite://playnite/start/28f00eb2-fc60-42aa-87b7-61a89a9874cc", "capa": "https://howlongtobeat.com/games/15356_Ben_10_Ultimate_Alien_Cosmic_Destruction.png"},
  {"nome": "Bellwood", "mapa": "mundi", "x": 25.7, "y": 26.7, "jogo": "Galvan Ben 10 FAN GAME", "link": "playnite://playnite/start/23a77ffa-04f3-480e-a590-a9e6dd5a90b0", "capa": "https://up.raindrop.io/raindrop/thumbs/125/674/943/1/1778268411176.png"},
  // --- mundi: Dust II ---
  {"nome": "Dust II", "mapa": "mundi", "x": 63.1, "y": 32.8, "jogo": "Counter-Strike 2", "link": "steam://rungameid/730", "capa": "https://cdn2.steamgriddb.com/grid/0662aa1719017e0efa5fa8daf0880c6e.png", "tags": ["counter strike 2"]},
  // --- mundi: Mirage ---
  {"nome": "Mirage", "mapa": "mundi", "x": 48.1, "y": 32.4, "jogo": "Counter-Strike 2", "link": "steam://rungameid/730", "capa": "https://cdn2.steamgriddb.com/grid/0662aa1719017e0efa5fa8daf0880c6e.png", "tags": ["counter strike 2"]},
  // --- mundi: Cache ---
  {"nome": "Cache", "mapa": "mundi", "x": 58.5, "y": 21.7, "jogo": "Counter-Strike 2", "link": "steam://rungameid/730", "capa": "https://cdn2.steamgriddb.com/grid/0662aa1719017e0efa5fa8daf0880c6e.png", "tags": ["counter strike 2"]},
  // --- mundi: Central City ---
  {"nome": "Central City", "mapa": "mundi", "x": 23.7, "y": 28.3, "jogo": "CW flash speedster Showdown", "link": "playnite://playnite/start/74c8cfb4-ef58-474f-ac6d-b1f35989b2c9", "capa": "https://up.raindrop.io/raindrop/thumbs/174/801/661/7/1780800935202.png"},
  {"nome": "Central City", "mapa": "mundi", "x": 23.7, "y": 28.3, "jogo": "CW flash speedster Showdown", "link": "playnite://playnite/start/74c8cfb4-ef58-474f-ac6d-b1f35989b2c9", "capa": "https://up.raindrop.io/raindrop/thumbs/174/801/661/7/1780800935202.png"},

  {"nome": "Central City", "mapa": "mundi", "x": 23.7, "y": 28.3, "cat": "roblox", "jogo": "The Flash: Project Speedforce", "link": "roblox://experiences/start?placeId=4174327442", "web": "https://www.roblox.com/games/4174327442", "capa": "https://tr.rbxcdn.com/180DAY-a82be9377f5f9b1a0f4c28946dfb545c/500/280/Image/Jpeg/noFilter"},
  {"nome": "Central City", "mapa": "mundi", "x": 23.7, "y": 28.3, "cat": "roblox", "jogo": "The Flash: Earth Prime", "link": "https://www.roblox.com/share?code=55d404c69682b044aba98bd868a4e3d1&type=ExperienceDetails&stamp=1753547944415", "capa": "https://tr.rbxcdn.com/180DAY-f63a4c3b52030b47c8cac7e9cba14d7e/500/280/Image/Jpeg/noFilter"},
  {"nome": "Central City", "mapa": "mundi", "x": 23.7, "y": 28.3, "cat": "roblox", "jogo": "The Flash: Infinite Earths", "link": "https://www.roblox.com/share?code=40593f5b01060a469b77066175ae1aa4&type=ExperienceDetails&stamp=1753556171612", "capa": "https://tr.rbxcdn.com/180DAY-11f4570a2670e9c780147113192cca7f/500/280/Image/Jpeg/noFilter"},
  {"nome": "Central City", "mapa": "mundi", "x": 23.7, "y": 28.3, "cat": "roblox", "jogo": "The Flash: Speedster Playground", "link": "roblox://experiences/start?placeId=17158668828", "web": "https://www.roblox.com/games/17158668828", "capa": "https://tr.rbxcdn.com/180DAY-898b1782b63543db99a11a9ec521e1c5/500/280/Image/Jpeg/noFilter"},
  // --- mundi: Los Santos ---
  {"nome": "Los Santos", "mapa": "mundi", "x": 17.2, "y": 31.1, "jogo": "Grand Theft Auto V", "link": "com.epicgames.launcher://apps/0584d2013f0149a791e7b9bad0eec102%3A6e563a2c0f5f46e3b4e88b5f4ed50cca%3A9d2d0eb64d5c44529cece33fe2a46482?action=launch&silent=true", "capa": "https://cheappcgames.in/wp-content/uploads/2024/02/Untitled-design-50-600x900.png", "tags": ["grand theft auto v (gta v)"]},
  // --- mundi: Valley of Peace ---
  {"nome": "Valley of Peace", "mapa": "mundi", "x": 78.9, "y": 33.1, "jogo": "Kung Fu Panda: Showdown of Legendary Legends", "link": "playnite://playnite/start/4b151b8c-3f35-48ce-a3b9-1421cb266579", "capa": "https://howlongtobeat.com/games/47291_Kung_Fu_Panda_Showdown_of_Legendary_Legends.jpg", "tags": ["kung fu panda showdown of legendary legends"]},
  // --- mundi: New York ---
  {"nome": "New York", "mapa": "mundi", "x": 28.9, "y": 27.8, "jogo": "LEGO Marvel's Avengers", "link": "playnite://playnite/start/2e1a0d01-58df-4784-ab7a-44a5e722c062", "capa": "https://i.redd.it/k1dgrp562l3a1.png", "tags": ["lego avengers"]},
  {"nome": "New York", "mapa": "mundi", "x": 28.9, "y": 27.8, "jogo": "LEGO Marvel Super Heroes", "link": "playnite://playnite/start/3e86313c-7e27-4b27-b798-380165e631f4", "capa": "https://rdl.ink/render/https%3A%2F%2Fcdn.cloudflare.steamstatic.com%2Fsteam%2Fapps%2F249130%2Flibrary_600x900_2x.jpg"},
  {"nome": "New York", "mapa": "mundi", "x": 28.9, "y": 27.8, "jogo": "LEGO Marvel Super Heroes 2", "link": "hydralauncher://run?shop=steam&objectId=647830", "capa": "https://cdn.cloudflare.steamstatic.com/steam/apps/647830/library_600x900_2x.jpg?t=1635187776"},
  {"nome": "New York", "mapa": "mundi", "x": 28.9, "y": 27.8, "jogo": "Marvel's Spider-Man: Miles Morales", "link": "playnite://playnite/start/d6e0fedb-47e9-4c87-abcd-bd785cd5dca9", "capa": "https://cdn.cloudflare.steamstatic.com/steam/apps/1817190/library_600x900_2x.jpg?t=1672773261", "tags": ["marvel spider man miles morales"]},
  {"nome": "New York", "mapa": "mundi", "x": 28.9, "y": 27.8, "jogo": "Marvel's Spider-Man", "link": "playnite://playnite/start/ab7c8d18-d7e6-4f41-ae24-c738828b2c2a", "capa": "https://m.media-amazon.com/images/M/MV5BMmRiOTExM2EtMDgwZi00OGY0LWIxNDgtNTZiY2RjNDc5NGU2XkEyXkFqcGc@._V1_.jpg", "tags": ["marvel's spider man game 2018"]},
  {"nome": "New York", "mapa": "mundi", "x": 28.9, "y": 27.8, "jogo": "Teenage Mutant Ninja Turtles: Danger of the Ooze", "link": "playnite://playnite/start/9e1e8e0a-42ef-4490-afa5-abcbd1c915db", "capa": "https://cdn2.steamgriddb.com/thumb/15c6fde6cad5054f09b0e29815cdfdd1.jpg"},
  {"nome": "New York", "mapa": "mundi", "x": 28.9, "y": 27.8, "cat": "roblox", "jogo": "Deadpool and Wolverine", "link": "https://www.roblox.com/share?code=876d1e3aba317a48ada78720f95e1006&type=ExperienceDetails&stamp=1753931618523", "capa": "https://tr.rbxcdn.com/180DAY-8346615be5973bc7a09e3e500dbf8dbb/500/280/Image/Jpeg/noFilter"},
  {"nome": "New York", "mapa": "mundi", "x": 28.9, "y": 27.8, "cat": "roblox", "jogo": "Iron Man: Reimagined", "link": "https://www.roblox.com/share?code=a324e67a8ef80c4e91ddb4bdb6cab959&type=ExperienceDetails&stamp=1753758902120", "capa": "https://tr.rbxcdn.com/180DAY-0af7b6541c47b971a1f210c83a540a83/500/280/Image/Jpeg/noFilter"},
  {"nome": "New York", "mapa": "mundi", "x": 28.9, "y": 27.8, "cat": "roblox", "jogo": "War Machines", "link": "https://www.roblox.com/share?code=6f97b3ab828cd446b7d23dc3874c5f95&type=ExperienceDetails&stamp=1753759940679", "capa": "https://tr.rbxcdn.com/180DAY-8a87e17ce831271ecd3116ec10c9bc6d/500/280/Image/Jpeg/noFilter"},
  // --- mundi: Jump City ---
  {"nome": "Jump City", "mapa": "mundi", "x": 16.0, "y": 29.0, "jogo": "LEGO Dimensions", "link": "playnite://playnite/start/bc03ea0a-0902-4035-92b4-d5ada812cebb", "capa": "https://cdn2.steamgriddb.com/grid/9772b7ba951a7ba095b34845e2c75632.png"},
  {"nome": "Jump City", "mapa": "mundi", "x": 16.0, "y": 29.0, "jogo": "Teen Titans (PS2)", "link": "playnite://playnite/start/21f05216-5e6a-4ab9-af07-c4d12cb125bd", "capa": "https://cdn2.steamgriddb.com/grid/f5ccb7fa2446fe0b02da98efebc01755.png", "tags": ["teen titans ps2 game"]},
  // --- mundi: Earth 01 (planeta inteiro) ---
  {"nome": "Earth 01 (planeta inteiro)", "mapa": "mundi", "x": 41.7, "y": 47.2, "jogo": "Microsoft Flight Simulator", "link": "playnite://playnite/start/33dc4bb6-b7d3-4298-a627-8de7d909aa06", "capa": "https://images.launchbox-app.com/b9721b10-8678-4687-a25a-196cbebfde96.jpg"},
  // --- mundi: NBA Court Stadium ---
  {"nome": "NBA Court Stadium", "mapa": "mundi", "x": 19.4, "y": 31.4, "jogo": "NBA 2K26", "link": "steam://rungameid/3472040", "capa": "https://shared.steamstatic.com/store_item_assets/steam/apps/3472040/bebd889b3d90330de84453f42c4dfd525a9ea06f/library_600x900_2x.jpg?t=1764346262", "tags": ["nba 2k26 (2025)"]},
  {"nome": "NBA Court Stadium", "mapa": "mundi", "x": 19.4, "y": 31.4, "jogo": "UNIBOX NBA 2K (v. NBA 2K26)", "link": "steam://rungameid/3472040", "capa": "https://i.imgur.com/XPBTfdm.jpg?fb", "tags": ["unibox nba 2k, v.nba 2k26"]},
  // --- mundi: Star City ---
  {"nome": "Star City", "mapa": "mundi", "x": 16.0, "y": 23.6, "cat": "roblox", "jogo": "Arrowverse (Map Updates)", "link": "roblox://experiences/start?placeId=3560255030", "web": "https://www.roblox.com/games/3560255030", "capa": "https://tr.rbxcdn.com/180DAY-428d917ee95f693ef23376112a69997a/500/280/Image/Jpeg/noFilter"},
  {"nome": "Star City", "mapa": "mundi", "x": 16.0, "y": 23.6, "cat": "roblox", "jogo": "Arrow Cave", "link": "https://www.roblox.com/share?code=6ffc301dd660ad42883a353ea85173a9&type=ExperienceDetails&stamp=1753556150188", "capa": "https://tr.rbxcdn.com/180DAY-8a9ffe603efa1270cdc5f589934137c9/500/280/Image/Jpeg/noFilter"},
  // --- mundi: Swellview ---
  {"nome": "Swellview", "mapa": "mundi", "x": 23.1, "y": 30.6, "cat": "roblox", "jogo": "Henry Danger", "link": "https://www.roblox.com/share?code=fff4c2a7570816429d6eaf8451f4201b&type=ExperienceDetails&stamp=1753556107275", "capa": "https://tr.rbxcdn.com/180DAY-ddd81cb732fb8224a26f069e374436d3/500/280/Image/Jpeg/noFilter"},
  {"nome": "Swellview", "mapa": "mundi", "x": 23.1, "y": 30.6, "cat": "roblox", "jogo": "Henry Danger RP", "link": "roblox://experiences/start?placeId=7952906077", "web": "https://www.roblox.com/games/7952906077", "capa": "https://tr.rbxcdn.com/180DAY-114470d81bc5907ce34d605c05cc0d00/500/280/Image/Jpeg/noFilter"},
  {"nome": "Swellview", "mapa": "mundi", "x": 23.1, "y": 30.6, "cat": "roblox", "jogo": "Henry Danger: The Man Cave 2", "link": "https://www.roblox.com/share?code=1e5338efdbaf7c4bb86b77caae046bb5&type=ExperienceDetails&stamp=1753556317341", "capa": "https://tr.rbxcdn.com/180DAY-f8e37ef61a65d0a4351cdc8cac7f2ba9/500/280/Image/Jpeg/noFilter"},
  {"nome": "Swellview", "mapa": "mundi", "x": 23.1, "y": 30.6, "cat": "roblox", "jogo": "Henry Danger: The Man Cave", "link": "https://www.roblox.com/share?code=a572118f423dbd4184cec25bd17d4152&type=ExperienceDetails&stamp=1753556343250", "capa": "https://tr.rbxcdn.com/180DAY-c9d9ee24d7fff4b7a284d6008675f9fc/500/280/Image/Jpeg/noFilter"},
  // --- mundi: Green Hills, Montana ---
  {"nome": "Green Hills, Montana", "mapa": "mundi", "x": 18.9, "y": 24.4, "cat": "roblox", "jogo": "The Sonic Movie: Cyber Truck", "link": "roblox://experiences/start?placeId=18203444482", "web": "https://www.roblox.com/games/18203444482", "capa": "https://tr.rbxcdn.com/180DAY-b5129410907d8492acc4d8bf3d0d2471/500/280/Image/Jpeg/noFilter"},
  // --- terra02: Barnyard ---
  {"nome": "Barnyard", "mapa": "terra02", "x": 6.5, "y": 88.3, "jogo": "Back to the Barnyard (PS2)", "link": "playnite://playnite/start/6f8c1d97-9b4c-4ead-a93a-53d0c911ceb2", "capa": "https://m.media-amazon.com/images/I/71jeTtJ9V6L._SL1500_.jpg", "tags": ["back to the barnyard game 600x900 ps2"]},
  // --- terra02: Wumpa Islands ---
  {"nome": "Wumpa Islands", "mapa": "terra02", "x": 55, "y": 35, "jogo": "Crash Bandicoot 4: It's About Time", "link": "playnite://playnite/start/bc8cd445-edca-4a99-bc04-8306a4ba7e16", "capa": "https://cdn2.steamgriddb.com/grid/8673b20bd905a864ca661d7a895c0458.png", "tags": ["crash bandicoot 4 its about time"]},
  // --- terra02: Inkwell Isle ---
  {"nome": "Inkwell Isle", "mapa": "terra02", "x": 30, "y": 12, "jogo": "Cuphead", "link": "playnite://playnite/start/82dcfcda-268d-462e-91f3-32aa764d945d", "capa": "https://cdn2.steamgriddb.com/grid/1781d4c52ad8fd7028ada1fd21691616.png"},
  {"nome": "Inkwell Isle", "mapa": "terra02", "x": 30, "y": 12, "cat": "roblox", "jogo": "Ultimate Cuphead Roleplay (WIP)", "link": "roblox://experiences/start?placeId=11284795229", "web": "https://www.roblox.com/games/11284795229", "capa": "https://tr.rbxcdn.com/180DAY-eb71778ff282f6268eb6bba7a01130ec/500/280/Image/Jpeg/noFilter"},
  // --- terra02: Sugar Rush Starway ---
  {"nome": "Sugar Rush Starway", "mapa": "terra02", "x": 45, "y": 18, "jogo": "DreamWorks All-Star Kart Racing", "link": "playnite://playnite/start/4b151b8c-3f35-48ce-a3b9-1421cb266579", "capa": "https://cdn2.steamgriddb.com/grid/fb853b2b311c5f61b0e0a51d04dce32c.png", "tags": ["dreamworks all-star kart racing 600x900 steamgrid"]},
  // --- terra02: Far Far Away ---
  {"nome": "Far Far Away", "mapa": "terra02", "x": 8, "y": 50, "jogo": "Dreamworks Shrek superslam", "link": "steam://rungameid/11507643624397471744", "capa": "https://cdn2.steamgriddb.com/grid/8975fd3befb71231e5df768af4135ff1.png"},
  // --- terra02: Flatgrass ---
  {"nome": "Flatgrass", "mapa": "terra02", "x": 15, "y": 70, "jogo": "Garry's Mod", "link": "steam://rungameid/4000", "capa": "https://cdn2.steamgriddb.com/grid/1f5778c9209ae463de644d0df0491320.png", "tags": ["garry's mod gmod"]},
  {"nome": "Flatgrass", "mapa": "terra02", "x": 15, "y": 70, "jogo": "Unibox HMOD", "link": "steam://rungameid/4000", "capa": "https://i.imgur.com/DwkUsgk.png"},
  // --- terra02: Bunker ---
  {"nome": "Bunker", "mapa": "terra02", "x": 25, "y": 82, "jogo": "Garry's Mod", "link": "steam://rungameid/4000", "capa": "https://cdn2.steamgriddb.com/grid/1f5778c9209ae463de644d0df0491320.png", "tags": ["garry's mod gmod"]},
  // --- terra02: Ninjago City ---
  {"nome": "Ninjago City", "mapa": "terra02", "x": 87.3, "y": 44.8, "jogo": "LEGO Ninjago Movie", "link": "playnite://playnite/start/7648e94c-3abd-4037-8d34-ad20b0445adc", "capa": "https://cdn2.steamgriddb.com/grid/d9a3df810b977ce0020e728ae1f78211.jpg"},
  // --- terra02: Mushroom Kingdom ---
  {"nome": "Mushroom Kingdom", "mapa": "terra02", "x": 31.7, "y": 23.2, "jogo": "mario kart 8", "link": "playnite://playnite/start/75fd541c-9359-4e79-b971-b88156d8fce6", "capa": "https://s.pacn.ws/1/p/vs/mario-kart-8-deluxe-572489.14.jpg?v=smioqd"},
  {"nome": "Mushroom Kingdom", "mapa": "terra02", "x": 31.7, "y": 23.2, "jogo": "new super mario bros", "link": "playnite://playnite/start/ffe405a9-d3ee-4a4e-9e24-8556b1a0f0cb", "capa": "https://howlongtobeat.com/games/6534_New_Super_Mario_Bros.png"},
  {"nome": "Mushroom Kingdom", "mapa": "terra02", "x": 31.7, "y": 23.2, "jogo": "New Super Mario Bros U Wii U", "link": "playnite://playnite/start/9a520984-4aa2-4ad3-9263-aa1f69e4c9d9", "capa": "https://cdn2.steamgriddb.com/grid/fdb3bab581e62940c7c21d8cc3a6c238.png"},
  {"nome": "Mushroom Kingdom", "mapa": "terra02", "x": 31.7, "y": 23.2, "jogo": "Newer Super Mario Bros. Wii", "link": "playnite://playnite/start/215e3ed0-bc31-408e-8e01-eb9cd78dd667", "capa": "https://cdn2.steamgriddb.com/grid/e0ac50f2862531538df32f8952993ab0.png"},
  {"nome": "Mushroom Kingdom", "mapa": "terra02", "x": 31.7, "y": 23.2, "jogo": "Super mario 3d world", "link": "playnite://playnite/start/b4191f99-95ad-4c43-b61b-ac0b5d301ddd", "capa": "https://cdn2.steamgriddb.com/grid/39eaa84fa49b129edaa137171ba60746.jpg"},
  {"nome": "Mushroom Kingdom", "mapa": "terra02", "x": 31.7, "y": 23.2, "jogo": "Super mario bros X2", "link": "playnite://playnite/start/40d05a68-2d3e-420f-9670-45cfc84ae86d", "capa": "https://cdn2.steamgriddb.com/grid/b50550db65337d60fa60e1cf770969cc.png"},
  {"nome": "Mushroom Kingdom", "mapa": "terra02", "x": 31.7, "y": 23.2, "jogo": "Super Mario Maker 2", "link": "playnite://playnite/start/ad6cfe53-b3fa-41fe-8cde-9f8197d75bea", "capa": "https://cdn2.steamgriddb.com/grid/1a3377beff1ae18422f3a8dfe9ef7231.png", "tags": ["super mario maker 2 600x900"]},
  {"nome": "Mushroom Kingdom", "mapa": "terra02", "x": 31.7, "y": 23.2, "jogo": "Super Mario odyssey", "link": "playnite://playnite/start/3e2d45fc-58d5-41d1-ac08-303d69878074", "capa": "https://cdn2.steamgriddb.com/grid/505870c8848f2d550944bf64008c9472.png"},
  {"nome": "Mushroom Kingdom", "mapa": "terra02", "x": 31.7, "y": 23.2, "jogo": "Wario World", "link": "playnite://playnite/start/8d12e535-bc58-4c8c-8505-28f21c44cf9f", "capa": "https://cdn2.steamgriddb.com/grid/372b342ff9361898d4cbb9f46c15a3c4.png"},
  // --- terra02: Overworld (Minecraft) ---
  {"nome": "Overworld (Minecraft)", "mapa": "terra02", "x": 56.7, "y": 89.8, "jogo": "Minecraft (and mods )", "link": "playnite://playnite/start/be75bbe8-9d33-42e1-ac94-7718daa62329", "capa": "https://cdn2.steamgriddb.com/grid/554e6178d92bbdf19f6f75b6351e94ef.png"},
  // --- terra02: Hidden Leaf Village ---
  {"nome": "Hidden Leaf Village", "mapa": "terra02", "x": 70.8, "y": 48.9, "jogo": "Naruto Shippuden: Ultimate Ninja Storm 4", "link": "playnite://playnite/start/68a4a89c-4726-4ed9-9713-7cc61340e613", "capa": "https://s.pacn.ws/1/p/pe/naruto-shippuden-ultimate-ninja-storm-4-457299.10.jpg?v=ruqh9a"},
  // --- terra02: Pacopolis ---
  {"nome": "Pacopolis", "mapa": "terra02", "x": 76.5, "y": 25.3, "jogo": "Pac-Man and the Ghostly Adventures", "link": "playnite://playnite/start/efde118f-ca69-4938-973b-4cab63938dd9", "capa": "https://cdn2.steamgriddb.com/grid/cbbfd74d4cb5aaf24c9e4a10d9f056d9.png"},
  {"nome": "Pacopolis", "mapa": "terra02", "x": 76.5, "y": 25.3, "jogo": "PAC-MAN™ and the Ghostly Adventures 2", "link": "playnite://playnite/start/d8e0a561-e5ee-4358-9335-4ec4e05f389d", "capa": "https://cdn2.steamgriddb.com/grid/3f620257e285a07801594d2fc33f758c.png"},
  // --- terra02: Jardim de Zomboss ---
  {"nome": "Jardim de Zomboss", "mapa": "terra02", "x": 27.6, "y": 49.3, "jogo": "Plants vs. Zombies 2: Gardendless", "link": "playnite://playnite/start/9639ad12-259d-46aa-818e-b1a8f153bd88", "capa": "https://cdn2.steamgriddb.com/grid/98ab6c6b42317110e4ba005e3d868643.png", "tags": ["plants vs. zombies 2 gardendless"]},
  // --- terra02: Neighborville ---
  {"nome": "Neighborville", "mapa": "terra02", "x": 60.4, "y": 68, "jogo": "Plants vs. Zombies: Battle for neighborville", "link": "playnite://playnite/start/b1342979-8042-4788-99d2-db698a8ddb03", "capa": "https://e.snmc.io/lk/f/x/99164660589f7b5ea3857b18e75ceac7/11997956"},
  // --- terra02: Backyard Battleground ---
  {"nome": "Backyard Battleground", "mapa": "terra02", "x": 62, "y": 50, "jogo": "Plants vs. Zombies: Garden Warfare 2", "link": "steam://rungameid/1922560", "capa": "https://cdn2.steamgriddb.com/grid/a1c470f9006ee12d3041fe60bc2d3ef7.png", "tags": ["plants vs. zombies™ garden warfare 2: deluxe edition"]},
  // --- terra02: Chemical Plant Zone ---
  {"nome": "Chemical Plant Zone", "mapa": "terra02", "x": 70, "y": 76, "jogo": "Sonic World dx fan game", "link": "playnite://playnite/start/eabb7c0a-12b3-4fea-8ab6-2e7ea2d66739", "capa": "https://cdn2.steamgriddb.com/grid/172384f693a577cc5d020a4e5a55698a.png"},
  {"nome": "Chemical Plant Zone", "mapa": "terra02", "x": 70, "y": 76, "jogo": "Sonic X Shadow Generations PC AND EMU", "link": "playnite://playnite/start/4f47a29f-4071-4040-9d02-65f389ec58cf", "capa": "https://up.raindrop.io/raindrop/thumbs/167/401/351/2/1784612027833.jpg"},
  // --- terra02: Green Hill Zone ---
  {"nome": "Green Hill Zone", "mapa": "terra02", "x": 58, "y": 84, "jogo": "Sonic X Shadow Generations PC AND EMU", "link": "playnite://playnite/start/4f47a29f-4071-4040-9d02-65f389ec58cf", "capa": "https://up.raindrop.io/raindrop/thumbs/167/401/351/2/1784612027833.jpg"},
  {"nome": "Green Hill Zone", "mapa": "terra02", "x": 58, "y": 84, "cat": "roblox", "jogo": "Sonic Freedom Universe (V5)", "link": "roblox://experiences/start?placeId=5002911364", "web": "https://www.roblox.com/games/5002911364", "capa": "https://tr.rbxcdn.com/180DAY-8a1130705c3c6d798b424ae8e5ae3401/500/280/Image/Jpeg/noFilter"},
  {"nome": "Green Hill Zone", "mapa": "terra02", "x": 58, "y": 84, "cat": "roblox", "jogo": "Sonic Prime Ultimate RP", "link": "roblox://experiences/start?placeId=16388314412", "web": "https://www.roblox.com/games/16388314412", "capa": "https://tr.rbxcdn.com/180DAY-baa01677aa2330b162a058bf5ead7f6f/500/280/Image/Jpeg/noFilter"},
  {"nome": "Green Hill Zone", "mapa": "terra02", "x": 58, "y": 84, "cat": "roblox", "jogo": "Sonic Projector: RP", "link": "https://www.roblox.com/share?code=d08a0f9c5bcc6347ab55a5948faa42b9&type=ExperienceDetails&stamp=1753761923825", "capa": "https://tr.rbxcdn.com/180DAY-575a4112a6a441015d545f12f69853c5/500/280/Image/Jpeg/noFilter"},
  {"nome": "Green Hill Zone", "mapa": "terra02", "x": 58, "y": 84, "cat": "roblox", "jogo": "Sonic Sandbox", "link": "roblox://experiences/start?placeId=10696920617", "web": "https://www.roblox.com/games/10696920617", "capa": "https://tr.rbxcdn.com/180DAY-60b0866e2c2c413aad74618b700f2aba/500/280/Image/Jpeg/noFilter", "nota": "feature sonic Prime Nine Playable 3d and a lot of sonic charaters"},
  {"nome": "Green Hill Zone", "mapa": "terra02", "x": 58, "y": 84, "cat": "roblox", "jogo": "Sonic Universe RP (v2.1.3)", "link": "roblox://experiences/start?placeId=554588260", "web": "https://www.roblox.com/games/554588260", "capa": "https://tr.rbxcdn.com/180DAY-f54de2eea411f83bcb8fa588ac38ebfc/500/280/Image/Jpeg/noFilter", "nota": "Features gerald robotnik and robotnik , Eggman nega,  and all main Heroes"},
  // --- terra02: Dimmsdale ---
  {"nome": "Dimmsdale", "mapa": "terra02", "x": 40, "y": 72, "jogo": "The Fairly OddParents Shadow Showdown", "link": "playnite://playnite/start/80df2e5d-b8a7-4971-9f3a-942f3003472f", "capa": "https://howlongtobeat.com/games/18102_The_Fairly_OddParents_Shadow_Showdown.png"},
  {"nome": "Dimmsdale", "mapa": "terra02", "x": 40, "y": 72, "jogo": "The Fairly OddParents: Breakin' Da Rules", "link": "playnite://playnite/start/0abc0ec7-d3c6-4d6e-9541-971af63ab912", "capa": "https://cdn2.steamgriddb.com/grid/423cdab935ce5de446361b658211d045.png"},
  // --- terra02: Britannia ---
  {"nome": "Britannia", "mapa": "terra02", "x": 85, "y": 62, "jogo": "The Seven Deadly Sins: Origin", "link": "steam://rungameid/3679080", "capa": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3679080/cffe528549b32416ef33f4f23df8496e9ff3ba7d/library_capsule_2x.jpg?t=1773678654", "tags": ["the seven deadly sins origin nanatsu no taizai 七つの大罪"]},
  {"nome": "Britannia", "mapa": "terra02", "x": 85, "y": 62, "jogo": "The Seven Deadly Sins: Knights of Britannia", "link": "playnite://playnite/start/fa873bf1-bc96-424d-812f-b73bcd76c27e", "capa": "https://up.raindrop.io/raindrop/thumbs/167/371/948/1/1775438250158.png"},
  // --- terra02: Eggman's Fortress ---
  {"nome": "Eggman's Fortress", "mapa": "terra02", "x": 92, "y": 88, "cat": "roblox", "jogo": "Eggman's Fortress", "link": "https://www.roblox.com/share?code=227d20b2cf56494abca598b9b884bb78&type=ExperienceDetails&stamp=1753932971056", "capa": "https://tr.rbxcdn.com/180DAY-9e0e773667a2149da0e21b90fa72614a/500/280/Image/Jpeg/noFilter"},
  // --- terra02: Squid Game Arena ---
  {"nome": "Squid Game Arena", "mapa": "terra02", "x": 88.5, "y": 50.8, "cat": "roblox", "jogo": "Sonic Movie Adventure (Squid Game)", "link": "roblox://experiences/start?placeId=6579215924", "web": "https://www.roblox.com/games/6579215924", "capa": "https://tr.rbxcdn.com/180DAY-a95c00e319ed9da7e5302acade692833/500/280/Image/Jpeg/noFilter"},
  // --- terra02: Radiator Springs ---
  {"nome": "Radiator Springs", "mapa": "terra02", "x": 20, "y": 92, "cat": "roblox", "jogo": "Cars 2: Worldwide Spies", "link": "https://www.roblox.com/share?code=7f2eb5828a7b8f458252185987f7a6cf&type=ExperienceDetails&stamp=1753764337713", "capa": "https://tr.rbxcdn.com/180DAY-e58419e571a24801a540818f4e499478/500/280/Image/Jpeg/noFilter"},
  {"nome": "Radiator Springs", "mapa": "terra02", "x": 20, "y": 92, "cat": "roblox", "jogo": "Cars World (Open World)", "link": "https://www.roblox.com/share?code=69ee52eba65d05429982237b4fc441f8&type=ExperienceDetails&stamp=1753899350680", "capa": "https://tr.rbxcdn.com/180DAY-87f18c2a6594d7a72997937184a9d477/500/280/Image/Jpeg/noFilter"},
  {"nome": "Radiator Springs", "mapa": "terra02", "x": 20, "y": 92, "cat": "roblox", "jogo": "World of Cars (Cars 3 Pack)", "link": "https://www.roblox.com/share?code=9655e4ed70166440b7c8a93487addb14&type=ExperienceDetails&stamp=1753765720383", "capa": "https://tr.rbxcdn.com/180DAY-53914752eea925034aff9260486a60d5/500/280/Image/Jpeg/noFilter"},
  // --- terra02: Cartoon Network Park ---
  {"nome": "Cartoon Network Park", "mapa": "terra02", "x": 72, "y": 8, "cat": "roblox", "jogo": "Cartoon Network Game On (Tycoon Theme Park)", "link": "https://www.roblox.com/share?code=ab83b086abc3244ba5c8c3f28b3e05a0&type=ExperienceDetails&stamp=1753547899702", "capa": "https://tr.rbxcdn.com/180DAY-43c460fc6b6359c21ce4205e15b201c9/500/280/Image/Jpeg/noFilter"},
  // --- terra02: Laboratório do Gru ---
  {"nome": "Laboratório do Gru", "mapa": "terra02", "x": 35, "y": 93, "cat": "roblox", "jogo": "Despicable Showcase", "link": "roblox://experiences/start?placeId=12252918740", "web": "https://www.roblox.com/games/12252918740", "capa": "https://tr.rbxcdn.com/180DAY-35f963258a5e594df18096f0a4bd29a5/500/280/Image/Jpeg/noFilter"},
  {"nome": "Laboratório do Gru", "mapa": "terra02", "x": 35, "y": 93, "cat": "roblox", "jogo": "Minions Adventure Obby: Despicable Forces Ultimate", "link": "roblox://experiences/start?placeId=8509720977", "web": "https://www.roblox.com/games/8509720977", "capa": "https://tr.rbxcdn.com/180DAY-ddbf38eb00281aa2e6b5ae13404b3cce/500/280/Image/Jpeg/noFilter"},
  // --- terra02: Rock of Eternity ---
  {"nome": "Rock of Eternity", "mapa": "terra02", "x": 84.8, "y": 16.4, "cat": "roblox", "jogo": "Shazam (artigo Pocket Tactics)", "link": "https://www.pockettactics.com/roblox/shazam", "capa": "https://www.pockettactics.com/wp-content/sites/pockettactics/2023/03/roblox-game-shazam-1.jpeg"},
  // --- terra02: Berk ---
  {"nome": "Berk", "mapa": "terra02", "x": 81, "y": 12.8, "cat": "roblox", "jogo": "HOW TO TRAIN YOUR DRAGON", "link": "https://www.roblox.com/share?code=08896383f6a3f14299751c3d2d70c1dd&type=ExperienceDetails&stamp=1754189906625", "capa": "https://tr.rbxcdn.com/180DAY-7bead7b685a631cf06a77dc9c2b5ae13/500/280/Image/Jpeg/noFilter"},
  // --- terra02: Unibox Roster ---
  {"nome": "Unibox Roster", "mapa": "terra02", "x": 45.2, "y": 9.3, "cat": "roblox", "jogo": "Prototype Roster of Characters 1", "link": "roblox://experiences/start?placeId=124415176425610", "web": "https://www.roblox.com/games/124415176425610", "capa": "https://t2.rbxcdn.com/180DAY-33891177d58dd79688074725a5cbddc0"},
  // --- terra02: Ilha dos Dragões ---
  {"nome": "Ilha dos Dragões", "mapa": "terra02", "x": 97.5, "y": 30, "cat": "roblox", "jogo": "Rise of Dragons [Beta]", "link": "https://www.roblox.com/share?code=e132b302738c594ebd44d8fe95f34808&type=ExperienceDetails&stamp=1753930755086", "capa": "https://tr.rbxcdn.com/180DAY-0221c2e74851bd5ea64046b31c41d73c/500/280/Image/Jpeg/noFilter"},
  // --- terra02: Station Square ---
  {"nome": "Station Square", "mapa": "terra02", "x": 80, "y": 88, "cat": "roblox", "jogo": "Sonic Adventure Reimagined", "link": "https://www.roblox.com/share?code=3f5c63a6d07d0e458b43198142adbbf1&type=ExperienceDetails&stamp=1753765234998", "capa": "https://tr.rbxcdn.com/180DAY-66137f37a12c54b4d788a2fa2c39187d/500/280/Image/Jpeg/noFilter"},
  // --- terra02: Elmore (Gumball) ---
  {"nome": "Elmore (Gumball)", "mapa": "terra02", "x": 60, "y": 8, "cat": "roblox", "jogo": "The Amazing World of Gumball", "link": "roblox://experiences/start?placeId=9536136641", "web": "https://www.roblox.com/games/9536136641", "capa": "https://tr.rbxcdn.com/180DAY-3a0db5aec8fa8d50796a6aee27b40710/500/280/Image/Jpeg/noFilter"},
  // --- ooo: Land of Ooo ---
  {"nome": "Land of Ooo", "mapa": "ooo", "x": 50, "y": 50, "jogo": "Adventure Time: Finn & Jake Investigations", "link": "playnite://playnite/start/91352a77-a5ad-4022-bf06-9ee3fdf8c328", "capa": "https://cdn2.steamgriddb.com/grid/1aea0402f6a3bd973399e96ea453ce18.png", "tags": ["adventure time finn and jake investigations"]},
  {"nome": "Land of Ooo", "mapa": "ooo", "x": 50, "y": 50, "jogo": "LEGO Dimensions", "link": "playnite://playnite/start/bc03ea0a-0902-4035-92b4-d5ada812cebb", "capa": "https://cdn2.steamgriddb.com/grid/9772b7ba951a7ba095b34845e2c75632.png"},
  {"nome": "Land of Ooo", "mapa": "ooo", "x": 50, "y": 50, "cat": "roblox", "jogo": "Adventure Time BETA", "link": "https://www.roblox.com/share?code=4dc894fd027cef4a913b665a94e0e71d&type=ExperienceDetails&stamp=1767144964968", "capa": "https://tr.rbxcdn.com/180DAY-0543afb54df867b18b618a475cca3e2d/500/280/Image/Jpeg/noFilter"},
  // --- galaxia: Dyson Sphere Program ---
  {"nome": "Dyson Sphere Program", "mapa": "galaxia", "x": 35, "y": 78, "jogo": "Dyson sphere program", "link": "playnite://playnite/start/ee2104fa-cab8-4b00-9010-21fa4ab63925", "capa": "https://s.pacn.ws/1/p/19z/dyson-sphere-program-827977.16.jpg?v=skej13"},
  // --- galaxia: Via Láctea ---
  {"nome": "Via Láctea", "mapa": "galaxia", "x": 50, "y": 55, "jogo": "Elite Dangerous", "link": "steam://rungameid/359320", "capa": "https://cdn2.steamgriddb.com/grid/923fd87995c88091a2c7118be00321d9.png", "tags": ["elite dangerous 00x90 steamgrid"]},
  {"nome": "Via Láctea", "mapa": "galaxia", "x": 50, "y": 55, "jogo": "SpaceEngine", "link": "playnite://playnite/start/e424ed8b-7ac5-4970-b29c-991daeb66643", "capa": "https://shared.steamstatic.com/store_item_assets/steam/apps/314650/library_600x900_2x.jpg?t=1742336080", "tags": ["space engine"]},
  {"nome": "Via Láctea", "mapa": "galaxia", "x": 50, "y": 55, "jogo": "universe sandbox", "link": "playnite://playnite/start/e1c5fd4a-d046-45f3-898b-65b1b54eb15e", "capa": "https://cdn2.steamgriddb.com/grid/0414273b216a92acaf9d27584e7603a6.png"},
  // --- galaxia: New Eden (EVE) ---
  {"nome": "New Eden (EVE)", "mapa": "galaxia", "x": 25, "y": 30, "jogo": "EVE Online", "link": "steam://rungameid/8500", "capa": "https://cdn2.steamgriddb.com/grid/620bde855d806c199c826760aa4dc009.png", "tags": ["eve online 600x900"]},
  // --- galaxia: Nauvis (Factorio) ---
  {"nome": "Nauvis (Factorio)", "mapa": "galaxia", "x": 58, "y": 82, "jogo": "Factorio", "link": "playnite://playnite/start/0188dcc2-7c3b-4466-ad88-ef2a5d903cb2", "capa": "https://cdn2.steamgriddb.com/grid/adc6076d3c42ca9994c2d251516936f2.png"},
  // --- galaxia: Galvan Prime ---
  {"nome": "Galvan Prime", "mapa": "galaxia", "x": 75, "y": 25, "jogo": "Galvan Ben 10 FAN GAME", "link": "playnite://playnite/start/23a77ffa-04f3-480e-a590-a9e6dd5a90b0", "capa": "https://up.raindrop.io/raindrop/thumbs/125/674/943/1/1778268411176.png"},
  // --- galaxia: Planeta Satisfactory ---
  {"nome": "Planeta Satisfactory", "mapa": "galaxia", "x": 18, "y": 62, "jogo": "Satisfactory", "link": "playnite://playnite/start/f3fdcef2-a746-44be-b29e-2ce6f5f16550", "capa": "https://shared.steamstatic.com/store_item_assets/steam/apps/526870/e0012550bfa8f930a06692b2904298e98ce1e2d4/library_600x900_2x.jpg?t=1749717451"},
  // --- galaxia: Galáxia do Mario ---
  {"nome": "Galáxia do Mario", "mapa": "galaxia", "x": 82, "y": 70, "jogo": "Super Mario Galaxy", "link": "playnite://playnite/start/f111ee83-e8ed-43a7-9b7f-aa680ceffeb7", "capa": "https://howlongtobeat.com/games/9377_Super_Mario_Galaxy.jpg"},
  {"nome": "Galáxia do Mario", "mapa": "galaxia", "x": 82, "y": 70, "jogo": "super mario galaxy 2", "link": "playnite://playnite/start/1f1032cb-82df-48f3-9b04-1372a3206642", "capa": "https://uauposters.com.br/media/catalog/product/3/8/383320140717-uau-posters-games-mario-54674-sb4-b-illust01-02-ad-kopie.jpg"},
  // --- galaxia: Cybertron ---
  {"nome": "Cybertron", "mapa": "galaxia", "x": 88, "y": 40, "cat": "roblox", "jogo": "Transformers Crossfire (vídeo: todos os personagens)", "link": "https://www.youtube.com/watch?v=Xd13QehvYxc", "capa": "https://i.ytimg.com/vi/Xd13QehvYxc/maxresdefault.jpg"},
  {"nome": "Cybertron", "mapa": "galaxia", "x": 88, "y": 40, "cat": "roblox", "jogo": "Transformers: Mech Crossfire", "link": "roblox://experiences/start?placeId=16433242199", "web": "https://www.roblox.com/games/16433242199", "capa": "https://t2.rbxcdn.com/180DAY-8dfd6709c47599b6b2a83a0f5f7a6127"},
  // --- galaxia02: Naboo ---
  {"nome": "Naboo", "mapa": "galaxia02", "x": 35, "y": 40, "jogo": "LEGO Star Wars: The Skywalker Saga", "link": "playnite://playnite/start/0a2f8733-bf1e-4850-ab27-12d7d3cf742d", "capa": "https://cdn2.steamgriddb.com/grid/077badd2adc72d657dc5917564b0c028.jpg"},
  {"nome": "Naboo", "mapa": "galaxia02", "x": 35, "y": 40, "jogo": "Star Wars battlefront II + MODS", "link": "playnite://playnite/start/aa14bdd1-ecdb-445d-b02e-4c11b0909271", "capa": "https://cdn2.steamgriddb.com/grid/673c8b18e7585d0d0c6b64aa006db341.png"},
  // --- galaxia02: Endor ---
  {"nome": "Endor", "mapa": "galaxia02", "x": 65, "y": 55, "jogo": "LEGO Star Wars: The Skywalker Saga", "link": "playnite://playnite/start/0a2f8733-bf1e-4850-ab27-12d7d3cf742d", "capa": "https://cdn2.steamgriddb.com/grid/077badd2adc72d657dc5917564b0c028.jpg"},
  {"nome": "Endor", "mapa": "galaxia02", "x": 65, "y": 55, "jogo": "Star Wars battlefront II + MODS", "link": "playnite://playnite/start/aa14bdd1-ecdb-445d-b02e-4c11b0909271", "capa": "https://cdn2.steamgriddb.com/grid/673c8b18e7585d0d0c6b64aa006db341.png"},
  // --- jogos ainda sem lugar: mova para o mapa certo ---
  {"nome": "all star brawl 2", "mapa": "pendentes", "x": 10, "y": 14, "jogo": "all star brawl 2", "link": "playnite://playnite/start/e1978a77-6747-44dd-995c-997adb58eb82", "capa": "https://cdn2.steamgriddb.com/grid/3635d82b31c099b92b6d165191f1111e.jpg"},
  {"nome": "amazing frog", "mapa": "pendentes", "x": 26, "y": 14, "jogo": "amazing frog", "link": "playnite://playnite/start/f6a15610-df2f-4a68-ae93-1a4d759ad84c", "capa": "https://cdn2.steamgriddb.com/grid/09370a86b92888cd472e4f9a8196c0b5.jpg"},
  {"nome": "Aragami 2", "mapa": "pendentes", "x": 42, "y": 14, "jogo": "Aragami 2", "link": "playnite://playnite/start/0ce8cf1c-3581-4afb-b264-d4c4023f86a4", "capa": "https://pressakey.com/gfxgames/boxart/full/Aragami-2-6916-1631397126.jpg"},
  {"nome": "Smash Bros Ultimate (poster)", "mapa": "pendentes", "x": 58, "y": 14, "jogo": "Smash Bros Ultimate (poster)", "link": "playnite://playnite/start/12c9af95-4199-4620-bb73-4d55c4400c1e", "capa": "https://img.elo7.com.br/product/zoom/236AD97/big-poster-gamer-smash-bros-ultimate-tamanho-90x60-cm-lo001-geek.jpg", "tags": ["big poster gamer smash bros ultimate tamanho 90x60 cm lo001 geek"]},
  {"nome": "Cartoon Network: Punch Time Explosion", "mapa": "pendentes", "x": 74, "y": 14, "jogo": "Cartoon Network: Punch Time Explosion", "link": "playnite://playnite/start/4fa66867-c20b-40cd-a63e-75309cb9bd10", "capa": "https://m.media-amazon.com/images/M/MV5BNThiN2RjOTQtMmE3YS00ZjE3LTkwMGQtNzI2NTY1NGVmNzJjXkEyXkFqcGc@._V1_.jpg"},
  {"nome": "Comedy Night", "mapa": "pendentes", "x": 90, "y": 14, "jogo": "Comedy Night", "link": "steam://rungameid/665360", "capa": "https://s.pacn.ws/1/p/103/comedy-night-649509.7.jpg?v=rlqial", "tags": ["comedy night on steam"]},
  {"nome": "Dbz budokai tenkaichi 3 Modded", "mapa": "pendentes", "x": 10, "y": 28, "jogo": "Dbz budokai tenkaichi 3 Modded", "link": "playnite://playnite/start/3d05624c-b633-48e8-818e-10d4dc0aac3c", "capa": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhOQX9bZSfrquaHKwzF1ELI9nN3tzrCldJA32n-pqogNLmdwuQeL5gQ8_AeGv8kpYv79DvlLkABz9nCWqTAvCruG8V0KKqlYYRepiTE1QaRdX8PeRMXKs3omG5tvsloULLLb-anFa7RTJ72/s640/dbz_budokai_tenkaichi_3_version_latino_final_cover_by_evolution_z.png"},
  {"nome": "Ghost Rider GhostRider", "mapa": "pendentes", "x": 26, "y": 28, "jogo": "Ghost Rider GhostRider", "link": "playnite://playnite/start/ee8ae6b6-9347-4def-9166-da2f2f08d606", "capa": "https://upload.wikimedia.org/wikipedia/en/2/23/Ghost_Rider_PS2.jpg"},
  {"nome": "Left 4 Dead 2", "mapa": "pendentes", "x": 42, "y": 28, "jogo": "Left 4 Dead 2", "link": "steam://rungameid/550", "capa": "https://www.bahu.pro/wp-content/uploads/2022/12/l4d2.png", "tags": ["left 4 dead 2 600x900"]},
  {"nome": "Multiversus", "mapa": "pendentes", "x": 58, "y": 28, "jogo": "Multiversus", "link": "steam://rungameid/1818750", "capa": "https://shared.steamstatic.com/store_item_assets/steam/apps/1818750/library_600x900_2x.jpg?t=1739901417"},
  {"nome": "Nulls Clash Royale Infinity", "mapa": "pendentes", "x": 74, "y": 28, "jogo": "Nulls Clash Royale Infinity", "link": "playnite://playnite/start/39a6d12a-ab7d-4de9-98e2-4251ae2a1e11", "capa": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ09P9NQ3fLBhyNTth6G5KCE5fBGGKopvLPSG07yY5VfU-fnO8kzMyKfFc&s=10"},
  {"nome": "Roblox Player", "mapa": "pendentes", "x": 90, "y": 28, "jogo": "Roblox Player", "link": "playnite://playnite/start/82e56a77-2394-4c7a-8733-e73b22958c8a", "capa": "https://cdn2.steamgriddb.com/grid/2557f86b3956d25d2efa5d5673d07161.png"},
  {"nome": "RoofTops and Alleys", "mapa": "pendentes", "x": 10, "y": 42, "jogo": "RoofTops and Alleys", "link": "playnite://playnite/start/25043ff1-feb5-4e1f-a0f0-833d13b4ba07", "capa": "https://cdn2.steamgriddb.com/thumb/cabd8ed3c817f8ba34835785cb2af534.jpg"},
  {"nome": "Saurian", "mapa": "pendentes", "x": 26, "y": 42, "jogo": "Saurian", "link": "playnite://playnite/start/25f85ada-d68a-4326-9ad4-75bf34151cea", "capa": "https://shared.steamstatic.com/store_item_assets/steam/apps/587450/library_600x900_2x.jpg?t=1572485305"},
  {"nome": "Smash bros Brawl PMEX REMIX+ULTRA 0.2.4", "mapa": "pendentes", "x": 42, "y": 42, "jogo": "Smash bros Brawl PMEX REMIX+ULTRA 0.2.4", "link": "steam://rungameid/16328706438056640512", "capa": "https://up.raindrop.io/raindrop/thumbs/173/191/798/5/1779692940707.png"},
  {"nome": "SMASH BROS WII REMIX WITH DOLPHIn", "mapa": "pendentes", "x": 58, "y": 42, "jogo": "SMASH BROS WII REMIX WITH DOLPHIn", "link": "playnite://playnite/start/ddeda4f6-7afa-4f56-95d8-6f519c143a69", "capa": "https://howlongtobeat.com/games/9441_Super_Smash_Bros.png"},
  {"nome": "Teardown pc", "mapa": "pendentes", "x": 74, "y": 42, "jogo": "Teardown pc", "link": "playnite://playnite/start/85e4aee9-2f21-401e-baca-bec1e934c0c4", "capa": "https://bdjogos.com.br/capas/19730-teardown-pc-capa-1.jpg"},
  {"nome": "the Isle", "mapa": "pendentes", "x": 90, "y": 42, "jogo": "the Isle", "link": "playnite://playnite/start/7d394bdb-ccdc-47ac-9539-b4de615e28b9", "capa": "https://cdn.cloudflare.steamstatic.com/steam/apps/376210/library_600x900_2x.jpg?t=1604082178"},
  {"nome": "Unibox PLAYER v.1 (Figma)", "mapa": "pendentes", "x": 10, "y": 56, "jogo": "Unibox PLAYER v.1 (Figma)", "link": "https://www.figma.com/board/nUvi16n8WKUPOOlY64sfzh/Unibox-Map--metaverse?t=yT4asI8SlOhDZaD1-0", "capa": "https://up.raindrop.io/raindrop/thumbs/126/579/017/7/1780614756033.png", "tags": ["unibox player v.1"]},
];
