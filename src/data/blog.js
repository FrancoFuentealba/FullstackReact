// Entradas del blog (contenido estático). `slug` es la parte de la URL: /blog/<slug>.
export const ENTRADAS_BLOG = [
    {
        slug: 'como-elegir-tu-primera-guitarra-electrica',
        titulo: 'Cómo elegir tu primera guitarra eléctrica',
        fecha: '2026-10-05',
        resumen: 'Cuerpo, mástil, pastillas y presupuesto: lo básico para decidir sin arrepentirte.',
        parrafos: [
            'Antes de mirar marcas, define qué música quieres tocar. Las pastillas de bobina simple suelen sonar más brillantes y son comunes en el pop y el blues; los humbucker entregan un sonido más grueso, útil para rock y metal.',
            'Revisa la comodidad: el largo de la escala, el grosor del mástil y el peso del cuerpo importan más de lo que parece, sobre todo si vas a practicar varias horas. Si puedes, pruébala en la tienda y toca acordes en las primeras posiciones.',
            'No gastes todo el presupuesto en la guitarra. Reserva una parte para un amplificador pequeño, un cable, un afinador y una correa. Un buen equipo de inicio completo rinde más que una guitarra cara con un amplificador malo.',
        ],
    },
    {
        slug: 'cuidados-basicos-de-una-guitarra-acustica',
        titulo: 'Cuidados básicos de una guitarra acústica',
        fecha: '2026-10-19',
        resumen: 'Humedad, cuerdas y almacenamiento: hábitos simples que alargan la vida de tu instrumento.',
        parrafos: [
            'La madera reacciona a la humedad y a los cambios de temperatura. Evita dejar la guitarra cerca de ventanas, estufas o dentro del auto, y guárdala en su funda cuando no la uses.',
            'Cambia las cuerdas cuando suenen opacas o cueste afinarlas; según cuánto toques, puede ser cada uno a tres meses. Limpiarlas con un paño seco después de tocar retrasa la oxidación.',
            'Si notas la tapa abombada, las cuerdas muy altas o ruidos extraños, consulta a un técnico antes de intentar ajustes mayores en el alma del mástil.',
        ],
    },
    {
        slug: 'guia-rapida-para-armar-un-home-studio',
        titulo: 'Guía rápida para armar un home studio',
        fecha: '2026-11-02',
        resumen: 'Interfaz de audio, micrófono y monitores: el equipo mínimo para grabar en casa.',
        parrafos: [
            'El corazón del estudio casero es la interfaz de audio: convierte el sonido del micrófono o la guitarra en una señal que entiende el computador. Para empezar, una de dos entradas es suficiente.',
            'Un micrófono de condensador sirve para voces e instrumentos acústicos; uno dinámico es más tolerante a ambientes con ruido. Suma un cable XLR, un soporte y un filtro antipop.',
            'Mientras no tengas monitores de estudio, unos audífonos cerrados te permiten grabar sin que el sonido se filtre al micrófono. Con el tiempo, el tratamiento acústico de la sala mejora más el resultado que cambiar de equipo.',
        ],
    },
];

export function buscarEntrada(slug) {
    return ENTRADAS_BLOG.find((entrada) => entrada.slug === slug) ?? null;
}
