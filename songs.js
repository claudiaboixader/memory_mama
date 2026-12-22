// songs.js

const SONG_CATEGORIES = {
    pelis: {
        label: "🎭 Mamma Mia",
        songs: [
            {
                id: "song_1",
                title: "The winner takes it all",
                artist: "ABBA",
                file: "audio/mamma_mia/twtia.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_2",
                title: "Dancing Queen",
                artist: "ABBA",
                file: "audio/mamma_mia/dancing_queen.mp3",
                starts: [5, 31, 51, 94, 145]
            },
            {
                id: "song_3",
                title: "Super trooper",
                artist: "ABBA",
                file: "audio/mamma_mia/super_trooper.mp3",
                starts: [38, 85, 103, 121, 138]
            },
            {
                id: "song_4",
                title: "Money, money, money",
                artist: "ABBA",
                file: "audio/mamma_mia/money.mp3",
                starts: [21, 37, 57, 77, 157]
            },
            {
                id: "song_5",
                title: "Slipping through my fingers",
                artist: "ABBA",
                file: "audio/mamma_mia/slipping_fingers.mp3",
                starts: [3, 32, 55, 69, 85]
            },
            {
                id: "song_6",
                title: "Our last summer",
                artist: "ABBA",
                file: "audio/mamma_mia/last_summer.mp3",
                starts: [81, 102, 125, 151, 171]
            }
        ]
    },
    pelis: {
        label: "🎬 Sèries i concursos",
        songs: [
            {
                id: "song_1",
                title: "La abeja maya",
                artist: "",
                file: "audio/series/abeja_maya.mp3",
                starts: [1, 22, 33, 41, 53]
            },
            {
                id: "song_2",
                title: "Los ángeles de charlie",
                artist: "",
                file: "audio/series/angeles_charlie.mp3",
                starts: [7, 28, 38, 52, 70]
            },
            {
                id: "song_3",
                title: "Aplauso",
                artist: "",
                file: "audio/series/aplauso.mp3",
                starts: [1, 11, 24, 79, 90]
            },
            {
                id: "song_4",
                title: "Barrio sesamo",
                artist: "",
                file: "audio/series/barrio_sesamo.mp3",
                starts: [1, 10, 20, 29, 37]
            },
            {
                id: "song_5",
                title: "La bola de cristal",
                artist: "",
                file: "audio/series/bola_cristal.mp3",
                starts: [72, 20, 39, 48, 58]
            },
            {
                id: "song_6",
                title: "Bonanza",
                artist: "",
                file: "audio/series/bonanza.mp3",
                starts: [1, 9, 17, 24, 28]
            },
            {
                id: "song_7",
                title: "Los chiripitifláuticos",
                artist: "",
                file: "audio/series/chiripitiflauticos.mp3",
                starts: [1, 10, 30, 39, 50]
            },
            {
                id: "song_8",
                title: "El coche fantástico",
                artist: "",
                file: "audio/series/coche_fantastico.mp3",
                starts: [1, 17, 37, 50, 57]
            },
            {
                id: "song_9",
                title: "Curro Jiménez",
                artist: "",
                file: "audio/series/curro_jimenez.mp3",
                starts: [1, 7, 18, 27, 37]
            },
            {
                id: "song_10",
                title: "Dallas",
                artist: "",
                file: "audio/series/dallas.mp3",
                starts: [1, 12, 23, 35, 52]
            },
            {
                id: "song_11",
                title: "Directísimo",
                artist: "",
                file: "audio/series/directisimo.mp3",
                starts: [10, 18, 25, 33, 48]
            },
            {
                id: "song_12",
                title: "El equipo A",
                artist: "",
                file: "audio/series/equipo_a.mp3",
                starts: [24, 32, 40, 48, 56]
            },
            {
                id: "song_13",
                title: "La família telerín",
                artist: "",
                file: "audio/series/familia_telerin.mp3",
                starts: [3, 17, 24, 33, 47]
            },
            {
                id: "song_14",
                title: "Gent de barri",
                artist: "",
                file: "audio/series/gent_de_barri.mp3",
                starts: [1, 7, 12, 17, 19]
            },
            {
                id: "song_15",
                title: "Los hombres de Harrelson",
                artist: "",
                file: "audio/series/harrelson.mp3",
                starts: [1, 19, 23, 39, 52]
            },
            {
                id: "song_16",
                title: "Heidi",
                artist: "",
                file: "audio/series/heidi.mp3",
                starts: [5, 23, 31, 41, 83]
            },
            {
                id: "song_17",
                title: "El hombre y la tierra",
                artist: "",
                file: "audio/series/hombre_tierra.mp3",
                starts: [10, 28, 36, 40, 54]
            },
            {
                id: "song_18",
                title: "Kojak",
                artist: "",
                file: "audio/series/kojak.mp3",
                starts: [1, 8, 16, 23, 38]
            },
            {
                id: "song_19",
                title: "Magnum",
                artist: "",
                file: "audio/series/magnum.mp3",
                starts: [1, 10, 15, 23, 30]
            },
            {
                id: "song_20",
                title: "Marco",
                artist: "",
                file: "audio/series/marco.mp3",
                starts: [56, 12, 20, 28, 39]
            },
            {
                id: "song_21",
                title: "No-do",
                artist: "",
                file: "audio/series/nodo.mp3",
                starts: [1, 4, 8, 12, 20]
            },
            {
                id: "song_22",
                title: "La pantera rosa",
                artist: "",
                file: "audio/series/pantera_rosa.mp3",
                starts: [12, 21, 31, 41, 48]
            },
            {
                id: "song_23",
                title: "Los payasos de la tele",
                artist: "",
                file: "audio/series/payasos_tele.mp3",
                starts: [1, 8, 22, 38, 53]
            },
            {
                id: "song_24",
                title: "Los picapiedra",
                artist: "",
                file: "audio/series/picapiedra.mp3",
                starts: [1, 7, 16, 22, 40]
            },
            {
                id: "song_25",
                title: "Starsky y hutch",
                artist: "",
                file: "audio/series/starsky_hutch.mp3",
                starts: [8, 22, 30, 49, 59]
            },
            {
                id: "song_26",
                title: "El tiempo es oro",
                artist: "",
                file: "audio/series/tiempo_oro.mp3",
                starts: [1, 7, 10, 14, 17]
            },
            {
                id: "song_27",
                title: "Un, dos, tres",
                artist: "",
                file: "audio/series/un_dos_tres.mp3",
                starts: [1, 7, 17, 24, 30]
            },
            {
                id: "song_28",
                title: "Verano Azul",
                artist: "",
                file: "audio/series/verano_azul.mp3",
                starts: [1, 7, 22, 32, 49]
            }
        ]
    },
    pupurri: {
        label: "🪩 Pupurri",
        songs: [
            {
                id: "song_1",
                title: "Al golpito",
                artist: "Quevedo, Nueve Línea",
                file: "audio/pupurri/al_golpito.mp3",
                starts: [1, 16, 39, 58, 95]
            },
            {
                id: "song_2",
                title: "All I want for christmas is you",
                artist: "Mariah Carey",
                file: "audio/pupurri/all_i_want_xmas.mp3",
                starts: [9, 27, 72, 80, 130]
            },
            {
                id: "song_3",
                title: "Chandelier",
                artist: "Sia",
                file: "audio/pupurri/chandelier.mp3",
                starts: [10, 32, 43, 86, 100]
            },
            {
                id: "song_4",
                title: "Diamonds",
                artist: "Rihanna",
                file: "/audio/pupurri/diamonds.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_5",
                title: "Diluvio",
                artist: "Rauw Alejandro",
                file: "audio/pupurri/diluvio.mp3",
                starts: [40, 50, 70, 88, 100]
            },
            {
                id: "song_6",
                title: "Els teus ulls",
                artist: "Alfred García",
                file: "audio/pupurri/els_teus_ulls.mp3",
                starts: [1, 23, 31, 48, 67]
            },
            {
                id: "song_7",
                title: "Esbarzers",
                artist: "La gossa sorda",
                file: "audio/pupurri/esbarzers.mp3",
                starts: [1, 27, 41, 53, 72]
            },
            {
                id: "song_8",
                title: "Escriurem",
                artist: "Miki Núñez",
                file: "audio/pupurri/escriurem.mp3",
                starts: [4, 19, 38, 53, 72]
            },
            {
                id: "song_9",
                title: "L'estaca",
                artist: "Lluís Llach",
                file: "audio/pupurri/estaca.mp3",
                starts: [1, 17, 37, 40, 101]
            },
            {
                id: "song_10",
                title: "Un foc que creix",
                artist: "Xavi Sarrià, Ginestà",
                file: "audio/pupurri/foc_que_creix.mp3",
                starts: [195, 39, 54, 62, 74]
            },
            {
                id: "song_11",
                title: "La gent que estimo",
                artist: "Oques Grasses",
                file: "audio/pupurri/gent_que_estimo.mp3",
                starts: [40, 49, 97, 106, 121]
            },
            {
                id: "song_12",
                title: "Girl on fire",
                artist: "Alicia Keys",
                file: "audio/pupurri/girl_on_fire.mp3",
                starts: [1, 20, 180, 64, 106]
            },
            {
                id: "song_13",
                title: "Imagine",
                artist: "John Lennon",
                file: "audio/pupurri/imagine.mp3",
                starts: [20, 51, 59, 96, 84]
            },
            {
                id: "song_14",
                title: "Jo mai mai",
                artist: "Joan Dausà",
                file: "audio/pupurri/jo_mai_mai.mp3",
                starts: [23, 34, 57, 68, 80]
            },
            {
                id: "song_15",
                title: "Kualqiier dia",
                artist: "Boikot",
                file: "audio/pupurri/kualquier_dia.mp3",
                starts: [9, 46, 35, 96, 143]
            },
            {
                id: "song_16",
                title: "La perla",
                artist: "Rosalía, YahritzaY su Esencia",
                file: "audio/pupurri/la_perla.mp3",
                starts: [4, 43, 53, 88, 141]
            },
            {
                id: "song_17",
                title: "Una lluna a l'aigua",
                artist: "Txarango",
                file: "audio/pupurri/lluna_aigua.mp3",
                starts: [2, 31, 40, 112, 98]
            },
            {
                id: "song_18",
                title: "La marina sta morena",
                artist: "Figa Flawas",
                file: "audio/pupurri/marina_morena.mp3",
                starts: [1, 12, 42, 56, 67]
            },
            {
                id: "song_19",
                title: "Mediterrània",
                artist: "La Fúmiga, El diluvi, VADEBO",
                file: "audio/pupurri/mediterrania.mp3",
                starts: [4, 16, 45, 78, 165]
            },
            {
                id: "song_20",
                title: "Mi gran noche",
                artist: "Raphael",
                file: "audio/pupurri/mi_gran_noche.mp3",
                starts: [1, 10, 45, 78, 92]
            },
            {
                id: "song_21",
                title: "Només viure",
                artist: "Ginestà",
                file: "audio/pupurri/nomes_viure.mp3",
                starts: [4, 17, 28, 64, 91]
            },
            {
                id: "song_22",
                title: "Non, je ne regrette rien",
                artist: "Édith Piaf",
                file: "audio/pupurri/non_je.mp3",
                starts: [10, 25, 44, 65, 103]
            },
            {
                id: "song_23",
                title: "Per nosaltres i els de dalt",
                artist: "Joan Dausà",
                file: "audio/pupurri/nosaltres_i_dalt.mp3",
                starts: [17, 47, 58, 73, 104]
            },
            {
                id: "song_24",
                title: "Pa amb oli i sal",
                artist: "Blaumut",
                file: "audio/pupurri/pa_oli_sal.mp3",
                starts: [30, 52, 64, 80, 125]
            },
            {
                id: "song_25",
                title: "La playa",
                artist: "La Oreja de Van Gogh",
                file: "audio/pupurri/playa.mp3",
                starts: [25, 42, 58, 95, 79]
            },
            {
                id: "song_26",
                title: "Què volen aquesta gent",
                artist: "Maria del Mar Bonet",
                file: "audio/pupurri/que_volen_aquesta_gent.mp3",
                starts: [26, 49, 64, 71, 115]
            },
            {
                id: "song_27",
                title: "The second waltz, Op. 99a",
                artist: "Dimitri Shostakovich, André Rieu, Johann Strauss Orquestra",
                file: "audio/pupurri/second_walz.mp3",
                starts: [4, 41, 65, 90, 143]
            },
            {
                id: "song_28",
                title: "A sky full of stars",
                artist: "Coldplay",
                file: "audio/pupurri/sky_full_stars.mp3",
                starts: [18, 50, 65, 79, 134]
            },
            {
                id: "song_29",
                title: "Sweet caroline",
                artist: "Neil Diamond",
                file: "audio/pupurri/sweet_caroline.mp3",
                starts: [14, 57, 135, 34, 146]
            },
            {
                id: "song_30",
                title: "Titanium",
                artist: "David Guetta, Sia",
                file: "audio/pupurri/titanium.mp3",
                starts: [1, 15, 48, 61, 100]
            },
            {
                id: "song_31",
                title: "Soy un truhán, soy un señor",
                artist: "Julio Iglesias",
                file: "audio/pupurri/truhan_senyor.mp3",
                starts: [12, 22, 31, 68, 60]
            },
            {
                id: "song_32",
                title: "Viva la vida",
                artist: "Coldplay",
                file: "audio/pupurri/viva_la_vida.mp3",
                starts: [12, 23, 61, 70, 120]
            },
            {
                id: "song_33",
                title: "Wake me up",
                artist: "Avicii",
                file: "audio/pupurri/wake_me_up.mp3",
                starts: [8, 53, 91, 124, 155]
            },
            {
                id: "song_34",
                title: "The nights",
                artist: "Avicii",
                file: "audio/pupurri/the_nights.mp3",
                starts: [12, 28, 42, 82, 125]
            }
        ]
    }
}