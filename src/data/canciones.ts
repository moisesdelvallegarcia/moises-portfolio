// Letras con acordes. En cada renglón, "(Acorde)" va justo antes de la sílaba donde cambia.
export interface Estrofa { etiqueta: string; lineas: string[] }
export interface Cancion { slug: string; titulo: string; autor: string; nota: string; acordes: string[]; estrofas: Estrofa[]; orden?: string; video?: string }

// Posiciones de 6.ª a 1.ª cuerda: x = no se toca, 0 = al aire, número = traste.
export const POSICIONES: Record<string, string> = {
  Do: 'x32010', Sol: '320003', Sol7: '320001', Mim: '022000', Lam: 'x02210', 'Fa maj7': 'xx3210',
};

export const CANCIONES: Cancion[] = [
  {
    slug: 'mas-alla-del-sol-naci',
    titulo: 'Más allá del sol nací',
    autor: 'Marco González',
    nota: 'Letra de Marco González, compartida con su permiso. El Fa va como Fa maj7: suena igual de bonito y es más fácil de tocar rápido.',
    acordes: ['Do', 'Sol', 'Mim', 'Lam', 'Fa maj7'],
    video: 'https://youtu.be/VB0z4GdeWvM',
    orden: 'Se canta de corrido hasta el la la la. Después se repite desde «Más allá del sol nací» y cierra con «Confía en la brisa».',
    estrofas: [
      { etiqueta: 'Inicio', lineas: [
        '(Do)Más allaaa (Sol)aaa del sol (Lam)nací',
        '(Fa maj7)una estrella en el cielo (Sol)ooo me trajo (Lam)aquí',
        '(Fa maj7)para vivir, (Sol)para descubrir',
        '(Mim)el gran secreto, (Lam)el gran misterio',
        '(Fa maj7)deee (Sol)eee vivir el (Lam)amor',
      ] },
      { etiqueta: '', lineas: [
        '(Fa maj7)Sentimiento al momento, (Sol)corazón latiendo',
        '(Mim)y sentir que todo (Lam)vive en mí',
        '(Fa maj7)que tooodo (Sol)vive en (Lam)ti',
      ] },
      { etiqueta: '', lineas: [
        '(Fa maj7)Confía en la brisa, no (Sol)hay tiempo y sin prisa',
        '(Mim)y ante la tormenta (Lam)la vida es eterna',
        '(Fa maj7)Aaa aaa… (Sol)aaa, hay que son(Lam)reír',
      ] },
      { etiqueta: '', lineas: [
        '(Fa maj7)Alegre despierto, (Sol)tus ojos yo miro',
        '(Mim)y en cada ser vivo (Lam)me observas a mí',
        '(Fa maj7)Aaa (Sol)aaa, a mí vi(Lam)vir',
      ] },
      { etiqueta: '', lineas: [
        '(Fa maj7)Todo es un espejo (Sol)perfecto, reflejo',
        '(Mim)de lo que hay (Lam)en mí',
        '(Fa maj7)de looo (Sol)ooo, que hay en (Lam)ti',
      ] },
      { etiqueta: '', lineas: [
        '(Fa maj7)El amor me levanta, (Sol)divina fragancia',
        '(Mim)aliento de vida, (Lam)atraes la luz',
        '(Fa maj7)Aaa (Sol)aaa, mi cora(Lam)zón',
      ] },
      { etiqueta: '', lineas: [
        '(Fa maj7)Te honro y te canto (Sol)cuando me levanto',
        '(Mim)levanto mi rezo (Lam)agradeciéndote',
        '(Fa maj7)Aaa (Sol)aaa, a ti gran Cre(Lam)ador',
      ] },
      { etiqueta: '', lineas: [
        '(Fa maj7)Creador de los cielos, (Sol)la tierra y el aire',
        '(Mim)el agua y el fuego, (Lam)y el todo de mí',
        '(Fa maj7)y el tooo (Sol)ooodo de (Lam)tiii iii',
      ] },
      { etiqueta: 'La la la (dos veces)', lineas: [
        '(Fa maj7)La la la la (Sol)lai la',
        '(Mim)la la la la (Lam)lai la',
        '(Fa maj7)y el tooo (Sol)ooodo de (Lam)tiii iii',
      ] },
    ],
  },
  {
    slug: 'bendito',
    titulo: 'Bendito',
    autor: 'Coro tradicional · estrofas de Moisés Del Valle',
    nota: 'Solo dos acordes: Do y Sol7 (también funciona con Sol). El coro va al principio y entre cada estrofa.',
    acordes: ['Do', 'Sol7'],
    estrofas: [
      { etiqueta: 'Coro', lineas: [
        '(Do)Bendito, bendito, bendito sea (Sol7)Dios,',
        'los ángeles cantan y alaban a (Do)Dios.',
        '(Do)Yo creo, Jesucristo, que estás en el al(Sol7)tar,',
        'oculto en la abuela te vengo a ado(Do)rar.',
      ] },
      { etiqueta: 'Estrofa 1', lineas: [
        '(Do)Bebiendo a la abuela, te encuentro a ti, Je(Sol7)sús,',
        'sentado en la calma te vengo a escu(Do)char.',
      ] },
      { etiqueta: 'Estrofa 2', lineas: [
        '(Do)Mi abuelo mapacho me viene a lim(Sol7)piar,',
        'la noche me abraza y aprendo a re(Do)zar.',
      ] },
      { etiqueta: 'Estrofa 3', lineas: [
        '(Do)Tonantzin me arrulla, el viento me da (Sol7)paz,',
        'lo que pesa en mi pecho lo vengo a sol(Do)tar.',
      ] },
      { etiqueta: 'Estrofa 4', lineas: [
        '(Do)Con canto y alegría mi rezo va a vo(Sol7)lar,',
        'y en mis hermanitos te vuelvo a encon(Do)trar.',
      ] },
    ],
  },
];

// "(Do)Más allá (Sol)del sol" → [{ acorde: 'Do', texto: 'Más allá ' }, { acorde: 'Sol', texto: 'del sol' }]
export function partes(linea: string) {
  const out: { acorde: string; texto: string }[] = [];
  const re = /\(([^)]+)\)/g; let ultimo = 0, acorde = '', m;
  while ((m = re.exec(linea))) { const t = linea.slice(ultimo, m.index); if (t || acorde) out.push({ acorde, texto: t }); acorde = m[1]; ultimo = re.lastIndex; }
  out.push({ acorde, texto: linea.slice(ultimo) });
  return out.filter((p, i) => p.texto || p.acorde || i === 0);
}
