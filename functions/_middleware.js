// autosvalpuesta.com sirve /demos/valpuesta/ como si fuera su raíz.
// Cualquier otro dominio (moisesdelvalle.com, vistas previas) pasa sin cambios.
const DOMINIO = 'autosvalpuesta.com';
const CARPETA = '/demos/valpuesta';
const DESC = 'Autos seminuevos en Morelia, Michoacán: fotos, precios y datos de cada auto. Recibimos tu auto a cuenta.';

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  if (url.hostname !== DOMINIO && url.hostname !== 'www.' + DOMINIO) return next();

  const mover = ruta => Response.redirect(`https://${DOMINIO}${ruta}${url.search}`, 301);
  if (url.hostname !== DOMINIO) return mover(url.pathname);
  if (url.pathname === CARPETA || url.pathname.startsWith(CARPETA + '/')) return mover(url.pathname.slice(CARPETA.length) || '/');
  if (url.pathname === '/admin') return mover('/admin/');
  if (url.pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nDisallow: /admin/\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

  const r = await env.ASSETS.fetch(new Request(new URL(CARPETA + url.pathname, url), request));
  const esHtml = (r.headers.get('Content-Type') || '').includes('text/html');
  // Archivo que no existe: no mostrar la página 404 del sitio de Moisés.
  if (r.status === 404 || (esHtml && url.pathname !== '/' && url.pathname !== '/admin/')) return Response.redirect(`https://${DOMINIO}/`, 302);
  if (url.pathname.startsWith('/admin/')) return r;

  const s = new Response(r.body, r);
  s.headers.delete('X-Robots-Tag');
  if (url.pathname !== '/' || !esHtml) return s;
  // Solo en su dominio se abre a Google; la copia en moisesdelvalle.com sigue oculta.
  return new HTMLRewriter()
    .on('meta[name="robots"]', { element: e => { e.remove(); } })
    .on('title', { element: e => { e.setInnerContent('Autos Valpuesta · Seminuevos en Morelia'); } })
    .on('head', { element: e => { e.append(`<link rel="canonical" href="https://${DOMINIO}/"><meta name="description" content="${DESC}"><meta property="og:title" content="Autos Valpuesta · Seminuevos en Morelia"><meta property="og:description" content="${DESC}"><meta property="og:image" content="https://${DOMINIO}/banner.jpg"><meta property="og:url" content="https://${DOMINIO}/">`, { html: true }); } })
    .transform(s);
}
