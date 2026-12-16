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
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_2",
                title: "Los ángeles de charlie",
                artist: "",
                file: "audio/series/angeles_charlie.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_3",
                title: "Aplauso",
                artist: "",
                file: "audio/series/aplauso.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_4",
                title: "Barrio sesamo",
                artist: "",
                file: "audio/series/barrio_sesamo.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_5",
                title: "La bola de cristal",
                artist: "",
                file: "audio/series/bola_cristal.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_6",
                title: "Bonanza",
                artist: "",
                file: "audio/series/bonanza.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_7",
                title: "Los chiripitifláuticos",
                artist: "",
                file: "audio/series/chiripitiflauticos.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_8",
                title: "El coche fantástico",
                artist: "",
                file: "audio/series/coche_fantastico.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_9",
                title: "Curro Jiménez",
                artist: "",
                file: "audio/series/curro_jimenez.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_10",
                title: "Dallas",
                artist: "",
                file: "audio/series/dallas.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_11",
                title: "Directísimo",
                artist: "",
                file: "audio/series/directisimo.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_12",
                title: "El equipo A",
                artist: "",
                file: "audio/series/equipo_a.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_13",
                title: "La família telerín",
                artist: "",
                file: "audio/series/familia_telerin.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_14",
                title: "Gent de barri",
                artist: "",
                file: "audio/series/gent_de_barri.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_15",
                title: "Los hombres de Harrelson",
                artist: "",
                file: "audio/series/harrelson.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_16",
                title: "Heidi",
                artist: "",
                file: "audio/series/heidi.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_17",
                title: "El hombre y la tierra",
                artist: "",
                file: "audio/series/hombre_tierra.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_18",
                title: "Kojak",
                artist: "",
                file: "audio/series/kojak.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_19",
                title: "Magnum",
                artist: "",
                file: "audio/series/magnum.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_20",
                title: "Marco",
                artist: "",
                file: "audio/series/marco.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_21",
                title: "No-do",
                artist: "",
                file: "audio/series/nodo.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_22",
                title: "La pantera rosa",
                artist: "",
                file: "audio/series/pantera_rosa.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_23",
                title: "Los payasos de la tele",
                artist: "",
                file: "audio/series/payasos_tele.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_24",
                title: "Los picapiedra",
                artist: "",
                file: "audio/series/picapiedra.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_25",
                title: "Starsky y hutch",
                artist: "",
                file: "audio/series/starsky_hutch.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_26",
                title: "El tiempo es oro",
                artist: "",
                file: "audio/series/tiempo_oro.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_27",
                title: "Un, dos, tres",
                artist: "",
                file: "audio/series/un_dos_tres.mp3",
                starts: [1, 44, 74, 103, 191]
            },
            {
                id: "song_28",
                title: "Verano Azul",
                artist: "",
                file: "audio/series/verano_azul.mp3",
                starts: [1, 44, 74, 103, 191]
            }
        ]
    }
}