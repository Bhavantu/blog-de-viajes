// Página de inicio según el idioma del navegador.
// Quien entra a blogcito.com desde afuera y no tiene el español entre los idiomas
// de su navegador va a /en/. Solo afecta a "/": los artículos no se tocan.
//
// Orden de decisión:
// 1. Navegación dentro del sitio (referer de blogcito): se queda en español.
// 2. Eligió idioma con el botón ES/EN (cookie blogcito_idioma): se respeta.
// 3. Robots o navegador sin idioma declarado: español (para que Google indexe la home en español).
// 4. El español figura entre los idiomas del navegador: español.
// 5. Cualquier otro idioma (inglés, vietnamita, alemán…): inglés.

export const COOKIE = 'blogcito_idioma';

const ROBOTS = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|preview|lighthouse|headless/i;

export function elegirIdioma({ acceptLanguage, cookie, referer, userAgent, host }) {
  if (referer) {
    try {
      if (new URL(referer).host === host) return 'es';
    } catch {}
  }

  const elegido = (cookie || '').match(new RegExp(`(?:^|;\\s*)${COOKIE}=(es|en)`));
  if (elegido) return elegido[1];

  if (ROBOTS.test(userAgent || '')) return 'es';

  const idiomas = (acceptLanguage || '')
    .split(',')
    .map((parte) => {
      const [codigo, ...params] = parte.trim().toLowerCase().split(';');
      const q = params.find((p) => p.trim().startsWith('q='));
      return { codigo, q: q ? parseFloat(q.split('=')[1]) : 1 };
    })
    .filter(({ codigo, q }) => codigo && codigo !== '*' && q > 0);

  if (idiomas.length === 0) return 'es';
  if (idiomas.some(({ codigo }) => codigo === 'es' || codigo.startsWith('es-'))) return 'es';
  return 'en';
}

export default async (request) => {
  const idioma = elegirIdioma({
    acceptLanguage: request.headers.get('accept-language'),
    cookie: request.headers.get('cookie'),
    referer: request.headers.get('referer'),
    userAgent: request.headers.get('user-agent'),
    host: new URL(request.url).host,
  });

  if (idioma !== 'en') return; // sigue al sitio normal (home en español)

  const destino = new URL(request.url);
  destino.pathname = '/en/';
  return new Response(null, {
    status: 302,
    headers: {
      Location: destino.toString(),
      'Cache-Control': 'no-store',
      Vary: 'Accept-Language, Cookie',
    },
  });
};

export const config = { path: ['/', '/index.html'] };
