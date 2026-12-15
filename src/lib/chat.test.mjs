// Prueba del chat guiado: `npm test`. Node ejecuta el TypeScript; aquí solo se le enseña el alias «@/».
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

registerHooks({
  resolve: (specifier, context, next) =>
    next(specifier.startsWith("@/") ? new URL(`../${specifier.slice(2)}.ts`, import.meta.url).href : specifier, context),
});

const { applyPreset, ask, nextStep, proposal, proposalUrl, reply } = await import("@/lib/chat");
const { chat, goals, kinds, topics } = await import("@/data/chat");
const { faq } = await import("@/data/faq");

/** Conversación completa: devuelve lo último que se sabe. */
const talk = (...texts) => texts.reduce((answers, text) => reply(answers, text).answers, {});

test("una conversación completa llega al resumen", () => {
  const done = talk("Belleza o barbería", goals.idea.label, "Páginas web profesionales, Reservas y pedidos", "Una barbería en Surco", "Barbería Lima", "Me llamo Ana Pérez", "+51 987 654 321");
  assert.equal(nextStep(done), "done");
  assert.deepEqual(done, {
    kind: "Belleza o barbería",
    goal: "idea",
    services: ["Páginas web profesionales", "Reservas y pedidos"],
    detail: "Una barbería en Surco",
    business: "Barbería Lima",
    name: "Ana Pérez",
    phone: "987654321",
  });
  assert.match(ask(done), /Ana\b/);
  const { title, subtitle, sections, phone } = proposal(done);
  assert.equal(title, "Barbería Lima");
  assert.equal(subtitle, "Belleza o barbería · Es una idea");
  assert.deepEqual(sections.map((section) => section.items.length), [2, 1]);
  assert.equal(phone, "987 654 321");
  const message = decodeURIComponent(proposalUrl(done));
  assert.match(message, /api\.whatsapp\.com/); // wa.me rompe los emojis
  assert.match(message, /Soy \*Ana Pérez\*[^]*\*Barbería Lima\*[^]*- Reservas y pedidos[^]*987 654 321/u);
  const short = decodeURIComponent(proposalUrl(done, true));
  assert.match(short, /Soy \*Ana Pérez\* y te envío la propuesta de \*Barbería Lima\*[^]*Me gustaría tener: Páginas web profesionales, Reservas y pedidos/u);
  assert.doesNotMatch(short, /Una barbería en Surco/);
  assert.equal(proposal({ ...done, business: chat.noName }).title, chat.proposal.untitled);
});

test("entiende texto libre y no vuelve a preguntar lo que ya sabe", () => {
  const known = talk("Tengo una barbería y quiero que la gente reserve su turno por la web");
  assert.equal(known.kind, "Belleza o barbería");
  assert.equal(nextStep(known), "goal");
  assert.equal(nextStep(reply(known, goals.idea.label).answers), "business");
  assert.deepEqual(known.services, ["Páginas web profesionales", "Reservas y pedidos"]);
});

test("responde preguntas sin perder el paso", () => {
  for (const text of ["¿Cuánto cuesta?", "precio", ...faq.map((item) => item.question)]) {
    const turn = reply({}, text);
    assert.deepEqual(turn.answers, {}, text);
    assert.equal(turn.say.length, 2, text);
  }
  assert.equal(reply({}, "cuanto cuesta una web").say[0], topics[0].answer);
  // En el nombre no se guarda la pregunta como si fuera la respuesta.
  const atName = { kind: "Tienda", goal: "idea", services: ["x"], detail: "x", business: "x" };
  assert.equal(nextStep(reply(atName, "¿Emiten factura?").answers), "name");
});

test("anota lo que no sabe y rechaza datos inválidos", () => {
  assert.deepEqual(reply({}, "¿Usan Shopify?").answers.questions, ["¿Usan Shopify?"]);
  const atPhone = { kind: "Tienda", goal: "idea", services: ["x"], detail: "x", business: "x", name: "Ana" };
  assert.equal(reply(atPhone, "12345").say[0], chat.errors.phone);
  assert.equal(reply(atPhone, "hola").answers.phone, undefined);
});

test("no pierde el detalle escrito junto al servicio ni confunde un nombre con una pregunta", () => {
  const text = "Una barbería en Surco, quiero que reserven por la web";
  const known = reply({ kind: "Tienda", goal: "idea" }, text).answers;
  assert.deepEqual(known, { kind: "Tienda", goal: "idea", services: ["Páginas web profesionales", "Reservas y pedidos"], detail: text });
  assert.equal(reply({ kind: "Tienda", goal: "idea" }, "Reservas y pedidos, Páginas web profesionales").answers.detail, undefined);
  assert.equal(reply(known, "Como en casa").answers.business, "Como en casa");
  assert.equal(reply({ kind: "Tienda", goal: "idea", services: ["x"] }, "¿Usan Shopify?").answers.detail, undefined);
});

test("una explicación larga con signo de pregunta se guarda como detalle", () => {
  const text = "Vendo tortas por Instagram y se me pasan los mensajes, ¿pueden ayudarme con eso?";
  assert.equal(reply({ kind: "Tienda", goal: "idea", services: ["x"] }, text).answers.detail, text);
});

test("cada rubro recibe su respuesta y el botón no adelanta otros datos", () => {
  for (const { label, hook } of kinds) {
    const turn = reply({}, label);
    assert.deepEqual(turn.answers, { kind: label });
    assert.equal(turn.say[0], hook);
  }
  assert.equal(reply({}, "Taxi").answers.kind, "Taxi");
  assert.equal(reply({}, "Somos una empresa de transporte").answers.kind, "Empresa");
});

test("un botón de la página deja respondido lo que ya se sabe", () => {
  const { answers } = applyPreset({}, { answers: { services: ["Reservas y pedidos"] } });
  assert.equal(nextStep(answers), "kind");
  assert.equal(nextStep(reply(reply(answers, "Tienda").answers, goals.live.label).answers), "detail");
});
