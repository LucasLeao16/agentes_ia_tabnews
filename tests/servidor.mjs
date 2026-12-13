import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { query } from "../infra/database.js";

const PORTA = 3100;
const URL_BASE = `http://localhost:${PORTA}`;

async function aguardarServidor(processo, limiteEmMs = 30_000) {
  const inicio = Date.now();

  while (Date.now() - inicio < limiteEmMs) {
    if (processo.exitCode !== null) {
      throw new Error(
        `O servidor encerrou com o código ${processo.exitCode} antes de ficar pronto`,
      );
    }

    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${limiteEmMs} ms`);
}

async function aguardarBancoDeDados(limiteEmMs = 30_000) {
  const inicio = Date.now();

  while (Date.now() - inicio < limiteEmMs) {
    try {
      await query("SELECT 1;");
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }

  throw new Error(`O banco de dados não respondeu em ${limiteEmMs} ms`);
}

export default async function setup({ provide }) {
  process.loadEnvFile(".env.development");
  await aguardarBancoDeDados();

  const require = createRequire(import.meta.url);
  const binarioDoNext = require.resolve("next/dist/bin/next");

  const servidor = spawn(
    process.execPath,
    [binarioDoNext, "start", "--port", String(PORTA)],
    { stdio: "inherit" },
  );

  try {
    await aguardarServidor(servidor);
  } catch (erro) {
    servidor.kill();
    throw erro;
  }

  provide("urlBase", URL_BASE);

  return async () => {
    if (servidor.exitCode !== null) return;

    const encerrado = new Promise((resolver) =>
      servidor.once("exit", resolver),
    );
    servidor.kill();
    await encerrado;
  };
}
