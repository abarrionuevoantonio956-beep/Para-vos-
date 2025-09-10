const canciones = [
    { titulo: "Bésame Mucho", artista: "Varios Artistas" },
    { titulo: "Contigo", artista: "El Canto del Loco" },
    { titulo: "Culpable o No", artista: "Luis Miguel" },
    { titulo: "Mi Persona Favorita", artista: "Alejandro Sanz y Camila Cabello" },
    { titulo: "Y Cómo Es Él", artista: "José Luis Perales" },
    { titulo: "Llamado de emergencia", artista: "Daddy Yankee" },
    { titulo: "Amo", artista: "Axel" },
    { titulo: "Te Regalo", artista: "Carla Morrison" },
    { titulo: "Eres", artista: "Café Tacvba" },
    { titulo: "Tu Falta de Querer", artista: "Mon Laferte" },
    { titulo: "Amar y Querer", artista: "José José" },
    { titulo: "Solamente tú", artista: "Pablo Alborán" },
    { titulo: "Me Rehúso", artista: "Danny Ocean" },
    { titulo: "Algo Contigo", artista: "Vicentico" },
    { titulo: "Ojalá Que Llueva Café", artista: "Juan Luis Guerra" },
    { titulo: "Todo Cambió", artista: "Camila" },
    { titulo: "La Incondicional", artista: "Luis Miguel" },
    { titulo: "Te Amo", artista: "Franco De Vita" },
    { titulo: "Para Tu Amor", artista: "Juanes" },
    { titulo: "Color Esperanza", artista: "Diego Torres" }
];

const poemas = [
    { titulo: "Si Tú Me Olvidas", autor: "Pablo Neruda" },
    { titulo: "Poema 20", autor: "Pablo Neruda" },
    { titulo: "Tus ojos", autor: "Amado Nervo" },
    { titulo: "Ausencia de ti", autor: "Mario Benedetti" },
    { titulo: "Poesía", autor: "Mario Benedetti" },
    { titulo: "Amor", autor: "Mario Benedetti" },
    { titulo: "Nocturno a Rosario", autor: "Manuel Acuña" },
    { titulo: "Cuando yo muera", autor: "Federico García Lorca" },
    { titulo: "Amor mío", autor: "Alfonsina Storni" },
    { titulo: "Piedra de sol", autor: "Octavio Paz" },
    { titulo: "El amor, amor", autor: "Luis Cernuda" },
    { titulo: "Viento del pueblo", autor: "Miguel Hernández" },
    { titulo: "Me gustas cuando callas", autor: "Pablo Neruda" },
    { titulo: "Soneto XXIII", autor: "Garcilaso de la Vega" },
    { titulo: "Amor constante más allá de la muerte", autor: "Francisco de Quevedo" }
];

function obtenerContenidoDiario() {
    const hoy = new Date();
    const diaDelAnio = Math.floor((hoy - new Date(hoy.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    
    const cancion = canciones[diaDelAnio % canciones.length];
    const poema = poemas[diaDelAnio % poemas.length];

    document.getElementById('titulo-cancion').textContent = cancion.titulo;
    document.getElementById('artista-cancion').textContent = cancion.artista;

    document.getElementById('titulo-poema').textContent = poema.titulo;
    document.getElementById('autor-poema').textContent = poema.autor;
}

obtenerContenidoDiario();
