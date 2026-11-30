const LISTA_JUEGOS = [
    // --- JUEGOS TOP SUELTOS ---
    { nombre: "1v1.LOL", categoria: "accion", icono: "🔫", etiqueta: "🔥 TOP 1", tamano: "tile-grande", tipo: "ugs", archivo: "cl1v1maybeidk.html" },
    { nombre: "Geometry Dash Lite", categoria: "habilidad", icono: "🟨", etiqueta: "🔥 HOT", tamano: "", tipo: "ugs", archivo: "clgdlite.html" },
    { nombre: "Slope", categoria: "habilidad", icono: "🟢", etiqueta: "", tamano: "", tipo: "ugs", archivo: "clslopeplus.html" },
    { nombre: "Retro Bowl", categoria: "deportes", icono: "🏈", etiqueta: "TOP", tamano: "tile-ancho", tipo: "ugs", archivo: "clretrobowl.html" },
    { nombre: "Drift Hunters", categoria: "deportes", icono: "🏎️", etiqueta: "3D", tamano: "", tipo: "ugs", archivo: "cldrifthuntersmerge.html" },
    { nombre: "Drive Mad", categoria: "habilidad", icono: "🚙", etiqueta: "", tamano: "", tipo: "ugs", archivo: "cldrivemady.html" },
    { nombre: "Stickman Hook", categoria: "habilidad", icono: "🕷️", etiqueta: "", tamano: "", tipo: "ugs", archivo: "clstickmanhook.html" },
    { nombre: "Superhot", categoria: "accion", icono: "🔺", etiqueta: "FPS", tamano: "", tipo: "ugs", archivo: "clsuperhot.html" },
    { nombre: "Among Us", categoria: "arcade", icono: "🚀", etiqueta: "", tamano: "", tipo: "ugs", archivo: "clamongus.html" },
    { nombre: "BitLife", categoria: "arcade", icono: "👶", etiqueta: "", tamano: "", tipo: "ugs", archivo: "clbitlife.html" },
    { nombre: "Happy Wheels", categoria: "habilidad", icono: "🦽", etiqueta: "", tamano: "", tipo: "ugs", archivo: "clhappywheels.html" },
    { nombre: "Smash Karts", categoria: "accion", icono: "💥", etiqueta: "3D", tamano: "", tipo: "ugs", archivo: "clsmashkartsworking.html" },
    { nombre: "Rooftop Snipers", categoria: "accion", icono: "🎯", etiqueta: "2P", tamano: "", tipo: "ugs", archivo: "clrooftopsnipers.html" },
    { nombre: "Basketball Stars", categoria: "deportes", icono: "🏀", etiqueta: "", tamano: "", tipo: "ugs", archivo: "clbasketballstars.html" },
    { nombre: "Cookie Clicker", categoria: "arcade", icono: "🍪", etiqueta: "", tamano: "", tipo: "ugs", archivo: "clcookieclickercool.html" },
    { nombre: "Hollow Knight Demake", categoria: "accion", icono: "🪲", etiqueta: "GBA", tamano: "", tipo: "ugs", archivo: "clhollowknight.html" },
    { nombre: "Atrapa el Cuadrado", categoria: "habilidad", icono: "🟥", etiqueta: "PROPIO", tamano: "", tipo: "html", url: "juego1.html" },

    // --- SAGAS COMPLETAS ---
    {
        nombre: "Saga FNAF",
        categoria: "accion",
        icono: "🐻",
        tamano: "tile-ancho",
        esSaga: true,
        juegos: [
            { nombre: "FNAF 1", icono: "🐻", tipo: "ugs", archivo: "clFNAF.html" },
            { nombre: "FNAF 2", icono: "🐰", tipo: "ugs", archivo: "clFNAF2.html" },
            { nombre: "FNAF 3", icono: "🧟", tipo: "ugs", archivo: "clFNAF3.html" },
            { nombre: "FNAF 4", icono: "👹", tipo: "ugs", archivo: "clFNAF4.html" },
            { nombre: "FNAF 4 Halloween", icono: "🎃", tipo: "ugs", archivo: "clfnaf4halloween.html" },
            { nombre: "Sister Location", icono: "🤡", tipo: "ugs", archivo: "clfnafsl.html" },
            { nombre: "Pizzeria Simulator", icono: "🍕", tipo: "ugs", archivo: "clfnafps.html" },
            { nombre: "Ultimate Custom Night", icono: "💀", tipo: "ugs", archivo: "clfnafucn.html" },
            { nombre: "FNAF World", icono: "🌍", tipo: "ugs", archivo: "clfnafworldd.html" }
        ]
    },
    {
        nombre: "Saga Minecraft",
        categoria: "arcade",
        icono: "⛏️",
        tamano: "tile-ancho",
        esSaga: true,
        juegos: [
            { nombre: "Minecraft 1.8.8 (EaglercraftX)", icono: "⚔️", tipo: "ugs", archivo: "EaglercraftX 1.8.8(u29).html" },
            { nombre: "Minecraft 1.8.8 Shadow Client", icono: "🌑", tipo: "ugs", archivo: "Shadow_Client.html" },
            { nombre: "Minecraft DragonX Client", icono: "🐉", tipo: "ugs", archivo: "Dragonxclient.html" },
            { nombre: "Minecraft 1.12.2", icono: "🧱", tipo: "ugs", archivo: "Eaglercraft1.12.html" },
            { nombre: "Minecraft 1.11.2", icono: "🦙", tipo: "ugs", archivo: "EaglercraftZ_1.11.2.html" },
            { nombre: "Minecraft 1.9", icono: "🛡️", tipo: "ugs", archivo: "EaglercraftL_1.9_v0_7_0_Offline_Signed.html" },
            { nombre: "Minecraft 1.5.2", icono: "🌲", tipo: "ugs", archivo: "eaglercraft.1.5.2.html" },
            { nombre: "Minecraft Parkour", icono: "🏃", tipo: "ugs", archivo: "clblockcraftparkour.html" }
        ]
    },
    {
        nombre: "Saga Henry Stickmin",
        categoria: "accion",
        icono: "💰",
        tamano: "",
        esSaga: true,
        juegos: [
            { nombre: "Breaking the Bank", icono: "🏦", tipo: "ugs", archivo: "clstickminbreakingbank.html" },
            { nombre: "Escaping the Prison", icono: "⛓️", tipo: "ugs", archivo: "clstickminescapingprison.html" },
            { nombre: "Stealing the Diamond", icono: "💎", tipo: "ugs", archivo: "clstickmanstealingdiamond.html" },
            { nombre: "Infiltrating the Airship", icono: "🚁", tipo: "ugs", archivo: "clstickminairship.html" },
            { nombre: "Fleeing the Complex", icono: "❄️", tipo: "ugs", archivo: "clstickminfleecomplex.html" }
        ]
    },
    {
        nombre: "Saga Pokémon",
        categoria: "arcade",
        icono: "⚡",
        tamano: "tile-ancho",
        esSaga: true,
        juegos: [
            { nombre: "Pokémon Esmeralda", icono: "🐉", tipo: "ugs", archivo: "clpokemonemerald.html" },
            { nombre: "Pokémon Rojo Fuego", icono: "🔥", tipo: "ugs", archivo: "clpokemonfirered.html" },
            { nombre: "Pokémon Verde Hoja", icono: "🍃", tipo: "ugs", archivo: "clpokemonleafgreen.html" },
            { nombre: "Pokémon Rubí", icono: "💎", tipo: "ugs", archivo: "clpokeruby.html" },
            { nombre: "Pokémon Zafiro", icono: "🌊", tipo: "ugs", archivo: "clpokemonsapphire.html" },
            { nombre: "Pokémon Platino (NDS)", icono: "🌌", tipo: "ugs", archivo: "clpokeplatinum.html" },
            { nombre: "Pokémon HeartGold (NDS)", icono: "💛", tipo: "ugs", archivo: "clpokeheartgold.html" },
            { nombre: "Pokémon SoulSilver (NDS)", icono: "🩶", tipo: "ugs", archivo: "clpokesoulsilver.html" },
            { nombre: "Pokémon Blanco (NDS)", icono: "⚪", tipo: "ugs", archivo: "clpokewhite.html" },
            { nombre: "Pokémon Negro (NDS)", icono: "⚫", tipo: "ugs", archivo: "clpokeblack.html" },
            { nombre: "Pokémon Radical Red", icono: "💢", tipo: "ugs", archivo: "clradicalred.html" },
            { nombre: "Pokémon Unbound", icono: "🌀", tipo: "ugs", archivo: "clpokemonunbound.html" }
        ]
    },
    {
        nombre: "Saga Super Mario",
        categoria: "arcade",
        icono: "🍄",
        tamano: "",
        esSaga: true,
        juegos: [
            { nombre: "Super Mario 64 (N64)", icono: "⭐", tipo: "ugs", archivo: "clsupermario64.html" },
            { nombre: "Super Mario 64 DS", icono: "🧢", tipo: "ugs", archivo: "clsupermario64ds.html" },
            { nombre: "Mario Kart 64 (N64)", icono: "🏎️", tipo: "ugs", archivo: "clmariokart64.html" },
            { nombre: "Mario Kart DS", icono: "🏁", tipo: "ugs", archivo: "clmariokartds.html" },
            { nombre: "New Super Mario Bros (NDS)", icono: "🪙", tipo: "ugs", archivo: "clnewsupermariobros.html" },
            { nombre: "Super Mario World (SNES)", icono: "🦖", tipo: "ugs", archivo: "clsupermarioworld.html" },
            { nombre: "Super Mario Bros (NES)", icono: "🧱", tipo: "ugs", archivo: "clsupermario.html" },
            { nombre: "Super Mario 63", icono: "🖌️", tipo: "ugs", archivo: "clsupermario63.html" }
        ]
    },
    {
        nombre: "Saga Subway Surfers",
        categoria: "habilidad",
        icono: "🏃",
        tamano: "",
        esSaga: true,
        juegos: [
            { nombre: "Barcelona", icono: "🇪🇸", tipo: "ugs", archivo: "clsubwaysurfersbarcelona.html" },
            { nombre: "Tokio / Beijing", icono: "🏮", tipo: "ugs", archivo: "clsubwaysurfersbeijing.html" },
            { nombre: "Berlín", icono: "🇩🇪", tipo: "ugs", archivo: "clsubwaysurfersberlin.html" },
            { nombre: "Buenos Aires", icono: "🇦🇷", tipo: "ugs", archivo: "clsubwaysurfersbuenosaires.html" },
            { nombre: "La Habana", icono: "🇨🇺", tipo: "ugs", archivo: "clsubwaysurfershavana.html" },
            { nombre: "Londres", icono: "🇬🇧", tipo: "ugs", archivo: "clsubwaysurferslondon.html" },
            { nombre: "México", icono: "🇲🇽", tipo: "ugs", archivo: "clsubwaysurfersmexico.html" },
            { nombre: "Miami", icono: "🌴", tipo: "ugs", archivo: "clsubwaysurfersmiami.html" },
            { nombre: "Mónaco", icono: "🏎️", tipo: "ugs", archivo: "clsubwaysurfersmonaco.html" },
            { nombre: "Zúrich", icono: "🇨🇭", tipo: "ugs", archivo: "clsubwaysurferszurich.html" }
        ]
    },
    {
        nombre: "Saga Papa's",
        categoria: "arcade",
        icono: "🍔",
        tamano: "",
        esSaga: true,
        juegos: [
            { nombre: "Papa's Pizzeria", icono: "🍕", tipo: "ugs", archivo: "clpizzapapa.html" },
            { nombre: "Papa's Burgeria", icono: "🍔", tipo: "ugs", archivo: "clpapasburgerIIIAAAAA.html" },
            { nombre: "Papa's Freezeria", icono: "🍨", tipo: "ugs", archivo: "clpapasfreezeria.html" },
            { nombre: "Papa's Taco Mia", icono: "🌮", tipo: "ugs", archivo: "clpapastacomia.html" },
            { nombre: "Papa's Hot Doggeria", icono: "🌭", tipo: "ugs", archivo: "clpapashotdoggeria.html" },
            { nombre: "Papa's Bakeria", icono: "🥧", tipo: "ugs", archivo: "clpapabakeria.html" },
{ nombre: "Papa's Donuteria", icono: "🍩", tipo: "ugs", archivo: "clpapadonut.html" }
]
},
{
nombre: "Saga GTA",
categoria: "accion",
icono: "🚓",
tamano: "",
esSaga: true,
juegos: [
{ nombre: "GTA Chinatown Wars (NDS)", icono: "🐉", tipo: "ugs", archivo: "clgtachina.html" },
{ nombre: "GTA Advance (GBA)", icono: "🚗", tipo: "ugs", archivo: "clgrandtheftautoadvance.html" },
{ nombre: "GTA 1 (PS1)", icono: "🏙️", tipo: "ugs", archivo: "clgta.html" },
{ nombre: "GTA 2 (PS1)", icono: "🔫", tipo: "ugs", archivo: "clgta22.html" }
]
},
{
nombre: "Saga Moto X3M",
categoria: "deportes",
icono: "🏍️",
tamano: "",
esSaga: true,
juegos: [
{ nombre: "Moto X3M 1", icono: "🏍️", tipo: "ugs", archivo: "clmotox3mm.html" },
{ nombre: "Moto X3M 2", icono: "🔥", tipo: "ugs", archivo: "clmotox3m2.html" },
{ nombre: "Moto X3M 3", icono: "⚡", tipo: "ugs", archivo: "clmotox3m3.html" },
{ nombre: "Moto X3M Pool Party", icono: "🏊", tipo: "ugs", archivo: "clmotox3mpoolparty.html" },
{ nombre: "Moto X3M Spooky Land", icono: "🎃", tipo: "ugs", archivo: "clmotox3mspookyland.html" },
{ nombre: "Moto X3M Winter", icono: "❄️", tipo: "ugs", archivo: "clmotox3mwinter.html" }
]
},
{
nombre: "Saga Vex",
categoria: "habilidad",
icono: "🤸",
tamano: "",
esSaga: true,
juegos: [
{ nombre: "Vex 3", icono: "3️⃣", tipo: "ugs", archivo: "clvex3.html" },
{ nombre: "Vex 4", icono: "4️⃣", tipo: "ugs", archivo: "clvex4.html" },
{ nombre: "Vex 5", icono: "5️⃣", tipo: "ugs", archivo: "clvex5.html" },
{ nombre: "Vex 6", icono: "6️⃣", tipo: "ugs", archivo: "clvex6.html" },
{ nombre: "Vex 7", icono: "7️⃣", tipo: "ugs", archivo: "clvex7.html" },
{ nombre: "Vex 8", icono: "8️⃣", tipo: "ugs", archivo: "clvex8.html" },
{ nombre: "Vex X3M", icono: "🏍️", tipo: "ugs", archivo: "clvexx3m.html" }
]
},
{
nombre: "Saga Friday Night Funkin",
categoria: "habilidad",
icono: "🎤",
tamano: "",
esSaga: true,
juegos: [
{ nombre: "FNF Original", icono: "🎤", tipo: "ugs", archivo: "clfridaynightfunkin.html" },
{ nombre: "FNF VS Whitty", icono: "💣", tipo: "ugs", archivo: "clfnfwhitty.html" },
{ nombre: "FNF VS Tricky", icono: "🤡", tipo: "ugs", archivo: "clfnftricky.html" },
{ nombre: "FNF VS Impostor v4", icono: "🚀", tipo: "ugs", archivo: "clfnfimposterv4.html" },
{ nombre: "FNF Indie Cross", icono: "☕", tipo: "ugs", archivo: "clfnfindiecross.html" },
{ nombre: "FNF VS Sonic.Exe", icono: "🦔", tipo: "ugs", archivo: "clfnfsonicexe4.html" },
{ nombre: "FNF VS Shaggy", icono: "🐶", tipo: "ugs", archivo: "clshaggy.html" }
]
},
{
nombre: "Saga Bloons TD",
categoria: "arcade",
icono: "🎈",
tamano: "",
esSaga: true,
juegos: [
{ nombre: "Bloons TD 1", icono: "🎈", tipo: "ugs", archivo: "clbloonsTD1.html" },
{ nombre: "Bloons TD 2", icono: "🎯", tipo: "ugs", archivo: "clbloonsTD2.html" },
{ nombre: "Bloons TD 3", icono: "🐵", tipo: "ugs", archivo: "clbloonsTD3.html" },
{ nombre: "Bloons TD 4", icono: "💣", tipo: "ugs", archivo: "clbloonsTD4.html" },
{ nombre: "Bloons TD 5", icono: "👑", tipo: "ugs", archivo: "clbtd5.html" }
]
}
];
            { nombre: "Papa's Pancakeria", icono: "🥞", tipo: "ugs", archivo: "clpapaspancakeria.html" },
            { nombre: "Papa's Wingeria", icono: "🍗", tipo: "ugs", archivo: "clpapaswingeria.html" },
            { nombre: "Papa's Sushiria", icono: "🍣", tipo: "ugs", archivo: "clpapassushiria.html" },
