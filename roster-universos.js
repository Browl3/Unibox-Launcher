// =====================================================
//  UNIBOX ROSTER - regras para descobrir o UNIVERSO de cada playermodel do GMod
//  Cada regra: [ "Universo", "regex (sem acento, minúsculas)", escopo ]
//    escopo opcional:  "p" = testa só a pasta do modelo   "n" = testa só o nome   (vazio = pasta + nome)
//  A PRIMEIRA regra que combinar vence, então as mais específicas ficam no topo.
//  Modelo que não combinar com nenhuma regra fica sem universo (pode ser ajustado aqui depois).
// =====================================================

UNIVERSOS.push(
  // ---- packs de ANIMAIS / criaturas (pela pasta) ----
  ["ARK: Survival Evolved", "(^|/)ark(/|$)|echo/ark|\\bark [a-z]", ""],
  ["Zoo Tycoon 2", "zt2m?(/|$)|_zt2", "p"],
  ["Animais", "tsbb/(animals|dogs|fishes|tyto)|tyto/|/animals/|/fishes/|/dogs/", "p"],

  ["James Bond", "james bond|\\b007\\b", ""],

  // ---- Star Wars ----
  ["Star Wars", "starwars|star wars|stormtrooper|protocol.?droid|sw_752|lswpp|clone trooper|battledroid|\\bjedi\\b|\\bsith\\b|mandalorian|darth|ahsoka|aaylasecura|bossk|boba fett|jabba|grievous|\\byoda\\b|skywalker|obi-?wan|kenobi|wookiee|chewbacca|r2-?d2|c-?3po|kriegsyntax/sw|grady|\\bsw [a-z]", ""],

  // ---- Pokémon / Nintendo / Sonic ----
  ["Pokémon", "pokemon|\\(172\\)|pikachu|pichu|charizard", ""],
  ["Sonic", "sonic|eggman|\\bchao\\b|knuckles|\\btails\\b|shadow the hedgehog|metal sonic|amy rose|sth(/|\\b)", ""],
  ["Nintendo", "captain_falcon|captain falcon|mario|luigi|wario|bowser|\\bpeach\\b|yoshi|donkey kong|kirby|zelda|\\blink\\b|samus|metroid|pikmin|supersmash|smashbrawl|ssb64|ssbb|splatoon|animal crossing|\\bwii\\b", ""],

  // ---- Dragon Ball / anime ----
  ["Dragon Ball", "dragonball|dragon ball|dbz|dbsz|dbs\\b|dragonsparking|sparking zero|goku|vegeta|gohan|piccolo|frieza|saiyan|majin buu|krillin|trunks|broly|gotenks|android ?1[678]|bardock|\\bcell\\b|android17|android18|giblet", ""],
  ["Naruto", "naruto|uchiha|sasuke|kakashi|hokage|akatsuki|itachi|madara|sharingan|boruto|sarada|hinata|konoha|rikudou|sage mode", ""],
  ["One Piece", "one piece|luffy|\\bzoro\\b|sanji|blackbeard|gear 5|straw hat|\\bnami\\b", ""],
  ["Bleach", "bleach|ichigo|hollow|bankai|kurosaki|rukia|aizen", ""],
  ["My Hero Academia", "all might|deku|bakugo|midoriya|todoroki|my hero|\\bmha\\b", ""],
  ["Jujutsu Kaisen", "gojo|sukuna|jujutsu|itadori|megumi", ""],
  ["Avatar: The Last Airbender", "\\baang\\b|azula|\\bzuko\\b|katara|\\btoph\\b|korra|avatar the last", ""],
  ["Anime (outros)", "denji|chainsaw man|tatsumaki|saitama|one.?punch|attack on titan|\\beren\\b|demon slayer|tanjiro|nezuko|astolfo|kasane teto|synth ?v|\\bmiku\\b|vocaloid|\\bbaki\\b|evangelion|spy x family|\\banya\\b|fullmetal|\\bmmd\\b", ""],

  // ---- Super-heróis ----
  ["Marvel", "marvel|avengers|spider-?man|spiderman|x-?men|xmen|wolverine|deadpool|gwenpool|\\bhulk|iron ?man|ironmen|\\bthor\\b|captain america|black panther|\\bvenom\\b|\\bmcu\\b|\\bmff\\b|mcoc|umvc3|future fight|hopwire|kaesar|killmonger|hydra|shield|black widow|hawkeye|ant-?man|antman|doctor doom|dr\\.? doom|doombot|magneto|cyclops|jean grey|daredevil|punisher|mysterio|black bolt|anti venom|carnage|black cat|\\bkang\\b|stan lee|mystique|yondu|taskmaster|quicksilver|blade(modern)?\\b|\\bblade\\b|\\bmh [a-z]|ben_grimm|squirrel girl|miles morales|gwen stacy|edge of time|civil war|infinity war|endgame|fantastic four|mr\\.? fantastic|human torch|silver surfer|galactus|ghost rider|moon knight|she-?hulk|scarlet witch|vision\\b|ultron|thanos|loki|groot|rocket raccoon|star-?lord|gamora|drax|nebula|doctor strange|wanda", ""],
  ["DC", "batman|arkham|gotham|\\bjoker\\b|harley|catwoman|\\brobin\\b|nightwing|\\bbane\\b|riddler|scarecrow|two-face|poison ivy|killer croc|superman|supergirl|wonder woman|\\bflash\\b|green lantern|\\blantern\\b|aquaman|cyborg|justice league|injustice|inj2|dcuo|dc legends|\\bdcu\\b|dceu|lex luthor|darkseid|black adam|shazam|deathstroke|zatanna|teen titans|starfire|beast boy|blue beetle|firestorm|booster gold|zsjl|\\bbak:|azrael|bruce wayne|alfred|commissioner gordon|barbara gordon|reverse/|kill01|dawn of justice|\\bdc\\b|lego batman|rorschach|watchmen|lbpp|lbm|batgirl|hush|clayface|mad hatter|man-bat|mr\\. freeze|ra's al ghul|penguin|oswald|talia|damian|red hood|jason todd|red death|redlantern|atrocitus|flashjl|bfclassic|rfn52|trigon|hellbat|\\bzod\\b|generalzod|impulse|inertia|godspeed|black manta|brainiac|doctor ?fate|solomon|grundy|overgirl|savitar|reverse ?flash|kid ?flash|jay garrick|speed force|raven\\b|\\batom\\b|ttg|tt beast", ""],
  ["Power Rangers", "power ranger|morphin|zord", ""],
  ["TMNT", "tmnt|ninja turtle|leonardo|donatello|raphael|michelangelo|splinter|shredder|krangd?\\b", ""],
  ["The Boys", "theboys|homelander|the boys|butcher|starlight|a-train", ""],
  ["Invincible", "invincible|omni-?man", ""],

  // ---- Games diversos ----
  ["Plants vs. Zombies", "pvz|plantsvszombies|plants vs|capuwubara|garden ?warfare|peashooter|sunflower|chomper|zomboss|all star imp|furcorn|entbrat|congle|agent corn|prunes|\\bgw[12]\\b|a_thing/pvz|gw1_", ""],
  ["Brawl Stars", "brawlstars|voidc|\\bbs\\b", ""],
  ["Clash of Clans", "clash of clans|clash royale|barbarian|supercell", ""],
  ["Angry Birds", "angrybirds|\\babg\\b|prawnmodels|corporal pig|foreman pig", ""],
  ["Minecraft", "minecraft|enderdragon|creeper|herobrine", ""],
  ["Dead by Daylight", "deadbydaylight|\\bdbd\\b|ink_man", ""],
  ["Five Nights at Freddy's", "fnaf|five nights|bonnie|\\bchica\\b|\\bfoxy\\b", ""],
  ["Call of Duty", "call of duty|\\bmw[23]\\b|modern warfare|\\bcod\\b|ghillie", ""],
  ["Counter-Strike", "csgo|\\bcss\\b|counter-strike|\\bcs2\\b|\\bct\\b", ""],
  ["Half-Life", "half-life|halflife|combine|citizen|rebel|\\bgman\\b|alyx|barney|scientist|group0\\d|a_citizen|green_cit|suit_cit|\\bhev\\b|vortigaunt|zombine|antlion|headcrab", ""],
  ["Team Fortress 2", "\\btf2\\b", ""],
  ["Left 4 Dead", "\\bl4d\\b|left 4 dead", ""],
  ["Grand Theft Auto", "\\bgta\\b|gtav|gta v|chimpanzee", ""],
  ["Hitman / Splinter Cell", "agent 47|hitman|saintbrutal|sam fisher|double agent", ""],
  ["Bomberman", "bomberman|\\bbomber\\b", ""],
  ["Crash Bandicoot", "crash ?bandicoot|\\bcrash\\b", ""],
  ["Mortal Kombat", "mortal kombat|sub-?zero|raiden|\\bmk\\d", ""],
  ["Overwatch", "overwatch", ""],

  // ---- Desenhos / filmes ----
  ["Rick and Morty", "rick and morty|morty|rick sanchez|ricksanchez", ""],
  ["The Simpsons", "simpson|homer\\b|\\bbart\\b|\\blisa\\b|marge|wiggum|krusty", ""],
  ["SpongeBob", "spongebob|bubble bass|patrick star|squidward|plankton|krabs|anchovy|bfbb|sandy cheeks", ""],
  ["Nickelodeon", "nicktoons|nt_snap|octaviacore|danny phantom|dannyp|jimmy neutron|rugrats|chuckie|hey arnold|fairly oddparents|\\bfop\\b|timmy turner|invader zim|ren and stimpy|\\bcosmo\\b|stu show|avatar: |nickelodeon", ""],
  ["Cartoon Network", "ben tennyson|ben ?10|gwen tennyson|gumball|tawog|regular ?show|steven universe|rose quartz|adventure ?time|adventuretime|\\bcake the cat|marceline|at_marceline|steven_universe|steven universe|powerpuff|dexter|ededdneddy|ed edd|billy and mandy|samurai jack|johnny bravo|foster|teen titans go", ""],
  ["Phineas and Ferb", "phineas|ferb|agent p|perry the platypus|doofenshmirtz|\\bfop\\b", ""],
  ["Disney / Pixar", "mickey|donald duck|goofy|lilo|stitch|frozen|elsa|ratatouille|\\bremy\\b|carl fredricksen|toy story|woody|buzz lightyear|monsters,? inc|sulley|nemo|lightning mcqueen|incredibles|inside out|zootopia|encanto|moana|wall-?e|lion king|\\btlk\\b|simba|mufasa|timon|pumbaa|big hero|baymax|tangled|hercules|planes\\b|cars\\b", ""],
  ["Filmes animados", "shrek|donkey|puss in boots|madagascar|alex the lion|moto moto|kung fu panda|how to train|toothless|hiccup|megamind|trolls|boss baby|bee movie|vanessa bee|barry b|diane foxington|bad guys|croods|flushed away|\\brio\\b|ice age|sid the sloth|\\bmanny\\b|scrat|despicable|minion|\\bgru\\b|vector|planet ?51|planet51|\\bdespicable", ""],
  ["Looney Tunes", "looney|bugs bunny|daffy|tweety|sylvester|porky|\\btaz\\b|space jam|\\btunes\\b", ""],
  ["Scooby-Doo", "scooby|shaggy|velma|daphne|fred jones", ""],
  ["Transformers", "transformers|optimus|megatron|bumblebee|decepticon|autobot|tfusion", ""],
  ["Miraculous", "miraculous|ladybug|chat noir", ""],
  ["Futurama", "futurama|\\bbender\\b|\\bleela\\b", ""],
  ["Garfield", "garfield", ""],
  ["Terror", "freddy krueger|jason voorhees|michael myers|ghostface|pennywise|chucky|leatherface", ""],
  ["Godzilla", "godzilla|kaiju", ""],
  ["Matrix", "matrix|neo_pon|morpheus|trinity_pon|\\bpon\\b|moorpheus", ""],
  ["Gravity Falls", "gravity falls|stanley pines|stanford pines|\\bpines\\b|keesekuchen|dipper|mabel|bill cipher", ""],
  ["Wreck-It Ralph", "wreckitralph|wreck-?it", ""],
  ["Family Guy", "familyguy|family guy|griffin|joe swanson|quagmire", ""],
  ["Breaking Bad", "gustavo|walter white|heisenberg|breaking bad", ""],
  ["Harry Potter", "dumbledore|harry potter|hogwarts|voldemort|hermione|snape", ""],
  ["Doctor Who", "doctor who|11thdoctor|tardis|thedoctor", ""],
  ["Ben 10", "diamonhead|diamondhead|vilgax|four arms|heatblast|\\bben\\b", ""],
  ["God of War", "gow3|god of war|\\bgow\\b", ""],
  ["Watch Dogs", "watchdogs|watch dogs", ""],
  ["Far Cry", "farcry", ""],
  ["Jurassic World", "jwe|jurassic", ""],
  ["Wallace & Gromit", "wg_cotw|wgcotw|wallace|gromit", ""],
  ["Chicken Run", "chicken_run|chicken run", ""],
  ["Mixels", "mixel", ""],
  ["Disney / Pixar (extra)", "disneyvillains|maleficent|coronation|annaisgood|mowgli|jungle book|rapunzel|meettherobinsons|breadwinners", ""],
  ["Seven Deadly Sins", "meliodas|seven deadly|nanatsu", ""],
  ["Anime (outros)", "jump ?force|light yagami|ryuk|hiei|trafalgar law|giorno|dio\\b|dih/|dih\\b|\\bino\\b|pakura|kurenai|haruno", ""],
  ["NBA", "nba2k|nba 2k|nba_|\\bnba\\b|basketball|lebron|michael jordan|kobe bryant|stephen curry|kevin durant|giannis|shaquille|\\bshaq\\b|kyrie irving|james harden|luka doncic|nikola jokic|wembanyama|dirk nowitzki|tim duncan|kevin garnett|allen iverson|dwyane wade|magic johnson|larry bird", ""],
  ["Músicos / Celebridades", "eminem|slim shady|xxxtentacion|\\bnas\\b|lil'|snoop|travis scott|ishowspeed|will smith|zuckerberg|noahg|megan fox|efeber", ""],
  ["Team Fortress 2", "tf2|bot_engineer", ""],
  ["Jump Force (misto)", "jumpforce", "p"],
  ["Fortnite", "fortnite", "p"],   // skins de Fortnite de outras franquias já foram pegas acima; sobram só as originais
  ["LEGO", "lego", ""]
);
