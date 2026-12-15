# Kodena · Landing page oficial

Landing page oficial de **Kodena**, startup de Lima que ayuda a PYMEs a conseguir, atender y fidelizar clientes por internet: web, agentes con IA y reservas.

**Stack:** Next.js 16 (App Router) + TypeScript + CSS Modules. Se exporta como sitio estático (`/out`). Fuente Inter desde npm (`@fontsource-variable`), sin depender de Google Fonts. Animaciones con CSS y un poco de JavaScript propio, sin librerías.

**Diseño:** pensado para dueños de negocio de 30 a 50 años: letra grande (texto base de 18 px), mensajes concretos, WhatsApp a un toque y nada de jerga. Identidad de Kodena según el tablero oficial: petróleo #123B49, coral #F16E59, durazno #F4AF87 y marfil #FAF7F3, tipografía Inter, botones en píldora, barrita coral sobre los títulos e íconos de línea coral. Dos temas con interruptor en el header: **claro** (marfil) y **oscuro** (petróleo profundo). Sin elección guardada, se usa el tema del sistema. El logo está en `src/components/ui/Logo.tsx` y los archivos del kit en `public/marca/`.

---

## Cómo correr el proyecto

Requisitos: Node.js 20.9 o superior (recomendado 22, ver `.nvmrc`).

```bash
npm install
cp .env.example .env.local   # completa tus valores
npm run dev                  # http://localhost:3000
```

En WebStorm: abre la carpeta, deja que instale las dependencias y usa la pestaña **npm** (o el botón ▶ junto a cada script de `package.json`).

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en vivo |
| `npm run build` | Genera el sitio estático en `/out` |
| `npm run start` | Sirve `/out` localmente para revisar el build final |
| `npm run lint` | ESLint |
| `npm run typecheck` | Revisión de TypeScript |
| `npm run check` | Lint + TypeScript + prueba del chat + build (correr antes de publicar) |

---

## Cómo editar textos

Todo el contenido está en `src/data/`. **No hace falta tocar componentes.**

| Archivo | Qué contiene |
| --- | --- |
| `src/data/site.ts` | Marca, WhatsApp, email, redes, razón social, RUC, Libro de Reclamaciones, menú y SEO |
| `src/data/content.ts` | Textos de cada sección: header, entrada, hero, sobre nosotros, servicios, proyectos, pasos, formulario de cierre, preguntas y footer. Regla: pocas palabras; que los ejemplos expliquen |
| `src/data/faq.ts` | Preguntas frecuentes (también alimentan el chat y el JSON-LD `FAQPage`) |
| `src/data/chat.ts` | Textos del chat, respuestas que sabe dar y palabras que reconoce |
| `src/data/testimonials.ts` | Testimonios (preparado y **oculto** hasta tener datos reales) |

- **Precios:** la landing no muestra precios de Kodena; se conversan por WhatsApp. Los montos en el celular de ejemplo del hero (por ejemplo, "Capuchino · S/ 12") son contenido ilustrativo.
- **WhatsApp:** todos los links salen de `src/lib/whatsapp.ts`, con un mensaje distinto para consulta general, demo (con el nombre, la descripción y el servicio que escribió el visitante en el hero), proyecto y formulario.
- **Chat:** guiado, sin IA. Pregunta el rubro, la etapa, los servicios, qué quiere lograr, el nombre del proyecto, el nombre y el celular, y arma una propuesta. La lógica está en `src/lib/chat.ts` (`npm test` la prueba) y `src/lib/proposal.ts` dibuja la propuesta como imagen. `proposalUrl()` es el único punto de salida y hoy abre WhatsApp con el mensaje escrito; la imagen se pega o se comparte aparte, porque una web no puede adjuntarla. Nada se guarda todavía. Sin JavaScript, los botones del chat abren WhatsApp.
- **Formulario:** `src/lib/lead.ts` valida y tiene la función aislada `submitLead()`. Hoy abre WhatsApp con el mensaje armado; para conectar un backend, reemplaza el cuerpo de `submitLead()`.
- **Colores:** solo los tokens de `src/app/globals.css`. Cada token tiene su valor claro en `:root` y su valor oscuro en `:root[data-theme="dark"]`; un componente nuevo funciona en los dos temas si usa tokens.

---

## Placeholders pendientes

| Placeholder | Dónde se cambia |
| --- | --- |
| `[WHATSAPP]` (número para los links) | `.env.local` → `NEXT_PUBLIC_WHATSAPP_NUMBER` |
| `[WHATSAPP]` (cómo se muestra en el footer) | `src/data/site.ts` → `contact.whatsappDisplay` |
| `[EMAIL]` | `src/data/site.ts` → `contact.email` |
| `[DOMINIO]` | `.env.local` → `NEXT_PUBLIC_SITE_URL` |
| Redes sociales | `src/data/site.ts` → `social` (las que sigan con `[URL …]` no se muestran) |
| `[RAZÓN SOCIAL]`, `[RUC]` | `src/data/site.ts` → `legal` |
| `[URL LIBRO DE RECLAMACIONES]` | `src/data/site.ts` → `legal.complaintsBookUrl` (obligatorio en Perú) |
| `[CONDICIONES DE LA GARANTÍA]` | `src/app/garantia/page.tsx` |
| Política de privacidad (Ley N.º 29733) y términos | `src/app/privacidad/page.tsx`, `src/app/terminos/page.tsx` |
| `[FECHA]` de las páginas legales | Las 3 páginas legales |
| GA4 y Meta Pixel | `.env.local` → `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID` |
| Imagen para redes (`public/og-image.png`) | Es la del prototipo, con la paleta anterior: hay que rehacerla en blanco y negro |

**Qué no se inventó:** no hay clientes, testimonios, reseñas, logos ni cifras de resultados. Sin plazos ni garantías publicadas hasta tener un caso real y condiciones escritas (la página `/garantia/` está sin enlazar y sin indexar). El único cliente que se muestra es Woodland Perú, con datos del proyecto que hicimos y capturas de su web publicada (`public/proyectos/`), sin cifras de ventas. El celular del hero y el reporte semanal dicen "Ejemplo ilustrativo".

**Datos pendientes:** mientras sigan como [PLACEHOLDER] en `src/data/site.ts`, el pie de página oculta el correo, el número, el RUC, la razón social y el Libro de Reclamaciones (no muestra corchetes). Al poner los datos reales aparecen solos. El Libro de Reclamaciones es obligatorio por ley en Perú: hay que tenerlo antes de publicar.

**Antes de publicar:** confirmar con cada proyecto de la sección (Woodland Perú, Kapital, Aula 20 y Doomsday) que autoriza mostrar su nombre y las capturas de su web. Doomsday muestra el logo y las carátulas de Marvel: conviene revisar ese uso o cambiar la captura.

---

## Secciones y animaciones

| Sección | Archivo | Qué se mueve |
| --- | --- | --- |
| Entrada | `ui/Intro.tsx` | Pantalla petróleo de ≈2,9 s: la K de Kodena se arma, «odena» se escribe como en un teclado y entra el lema; al salir, la marca se desvanece y un círculo se abre desde el centro. Solo CSS, una vez por sesión, nunca con movimiento reducido |
| Header | `sections/Header.tsx` | Fijo: logo, enlaces en una cápsula al centro, interruptor de tema (el tema nuevo se abre en círculo) y botón «Contáctanos» que abre el chat. Al bajar gana un fondo con borde fino. En celular, menú desplegable |
| Hero | `sections/Hero.tsx` | Titular «Webs, agentes con IA y apps a tu medida» centrado, botón coral que abre el chat, enlace a los proyectos y, abajo, un abanico de trabajos reales sin huecos: Doomsday a la izquierda, Woodland al centro y Kapital a la derecha; los celulares son el de Woodland y el de Kapital. Las capturas están en `public/proyectos/` y los datos en `hero.showcase` de `src/data/content.ts`. Las piezas entran una vez, de abajo hacia arriba. El margen lateral (`--gutter` en `globals.css`) es el mismo en header, portada y secciones |
| Antes y después | `sections/BeforeAfter.tsx` | Ejemplo ilustrativo: WhatsApp lleno de mensajes sin responder frente a la web con un asistente que registra el turno |
| Servicios | `sections/Services.tsx` | Cuatro tarjetas con ícono de línea coral, nombre claro y enlace que abre el chat |
| Quiénes somos | `sections/About.tsx` | Texto al costado de una sola foto del equipo; de ella cuelga una cuerda con nudos (como un quipu) con un hilo y una palabra bajo cada integrante, sin nombres ni roles. La foto es `public/equipo/equipo.webp`. La cuerda se tiende y los hilos bajan al llegar a la sección |
| Mira cómo quedaría tu negocio | `sections/LiveDemo.tsx`, `HeroPreview.tsx` | El visitante escribe el nombre de su negocio, a qué se dedica y qué necesita (W web, A agente, S reservas y pedidos, D app) y el ejemplo se arma en vivo. Textos en `liveDemo` de `src/data/content.ts` |
| Proyectos | `sections/Project.tsx` | Bloque petróleo con pestañas (Woodland Perú, Kapital, Aula 20 y Doomsday): capturas de sus webs publicadas (escritorio y celular), lo que contiene cada una y un enlace para verla. Los proyectos están en `projects` de `src/data/content.ts` y las capturas en `public/proyectos/` |
| Así trabajamos | `sections/HowItWorks.tsx` | La línea de pasos se dibuja y los pasos entran uno a uno |
| Chat | `sections/Chat.tsx` | Botón flotante y ventana en todas las páginas (pantalla completa en el celular). Cualquier enlace con `chatLink()` la abre, con lo que ya se sabe respondido |
| Preguntas, Formulario (cierre), Footer | `sections/*.tsx` | Títulos que suben desde una máscara y bloques que aparecen al entrar en pantalla |

Con `prefers-reduced-motion` todo se ve en su estado final.

---

## Medición

Con `NEXT_PUBLIC_GA_ID` y/o `NEXT_PUBLIC_META_PIXEL_ID` se cargan GA4 y Meta Pixel. Eventos: `chat_open` (Contact), `whatsapp_click` (Contact), `demo_cta_click` y `lead_submit` (Lead). Para medir un botón nuevo, agrégale `data-track="evento"` y `data-track-label="etiqueta"`.

---

## Desplegar en Vercel

1. Importa el repositorio en [vercel.com/new](https://vercel.com/new).
2. En **Settings → Environment Variables**, agrega las variables de `.env.example`.
3. `main` publica el sitio y cada pull request genera una URL de vista previa.
4. En **Settings → Domains**, conecta el dominio y actualiza `NEXT_PUBLIC_SITE_URL`.

---

## Cómo colaborar

Una sola rama fija, `main` (producción). Cada cambio va en su propia rama y entra a `main` por pull request. Detalle en [CONTRIBUTING.md](CONTRIBUTING.md). Cada pull request y cada push a `main` pasa por CI (lint, TypeScript y build).

## Estructura

```
src/
├── app/                  # layout, página, páginas legales, sitemap, robots, ícono, tokens (globals.css)
├── components/
│   ├── sections/         # una sección por archivo, cada una con su .module.css
│   ├── ui/               # Logo, Intro, ThemeToggle, Icons (LineIcon), RevealObserver, TrackClicks
│   ├── Analytics.tsx     # GA4 + Meta Pixel
│   ├── JsonLd.tsx        # ProfessionalService + FAQPage
│   └── LegalPage.tsx     # plantilla de páginas legales
├── data/                 # TODO el contenido editable
└── lib/                  # chat, proposal, whatsapp, analytics, lead (submitLead), domain
```
