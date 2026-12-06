import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("Páginas", () => {
  test("a home retorna 200 e mostra Em Construção", async () => {
    const resposta = await fetch(`${urlBase}/`);
    const html = await resposta.text();

    expect(resposta.status).toBe(200);
    expect(html).toMatch(/<h1[^>]*>Em Construção<\/h1>/);
  });

  test("um endereço que não existe retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/endereco-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
