// Aucune connexion distante : PostgreSQL embarqué et jetons simulés, pour la recette uniquement.
import { readFile, readdir } from 'node:fs/promises';
import { PGlite } from '@electric-sql/pglite';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';

function sqlPourPglite(texte) {
  const variables = new Map();
  const sql = texte.split(/\r?\n/).filter((ligne) => {
    if (!ligne.startsWith('\\')) return true;
    if (ligne === '\\set ON_ERROR_STOP on') return false;
    const declaration = /^\\set\s+([a-z_]+)\s+'''([0-9a-f-]{36})'''\s*$/.exec(ligne);
    if (!declaration) throw new Error(`Directive psql non gérée : ${ligne}`);
    variables.set(declaration[1], declaration[2]);
    return false;
  }).join('\n');
  return sql.replace(/(?<!:):([a-z_]+)\b/g, (capture, nom) => (
    variables.has(nom) ? ("'" + variables.get(nom) + "'") : capture
  ));
}

const ici = new URL('./', import.meta.url);
const migrations = new URL('../migrations/', ici);
const base = await PGlite.create({ extensions: { pgcrypto } });

async function jouer(dossier, nom) {
  try {
    return await base.exec(sqlPourPglite(await readFile(new URL(nom, dossier), 'utf8')));
  } catch (error) {
    throw new Error(`${nom} : ${error.message}`, { cause: error });
  }
}

try {
  await jouer(ici, '00_simulation_supabase.sql');
  const schema = (await readdir(migrations)).filter((n) => /^\d+_.*\.sql$/.test(n)).sort();
  for (const nom of schema) await jouer(migrations, nom);
  const tests = (await readdir(ici)).filter((n) => /^[1-9]\d_.*\.sql$/.test(n)).sort();
  let assertions = 0;
  for (const nom of tests) {
    await jouer(ici, nom);
    const { rows } = await base.query('select n from tests.compteur');
    const n = Number(rows[0]?.n ?? 0);
    assertions += n;
    console.log(`${nom} : ${n} assertions réussies`);
  }
  console.log(`${schema.length} migrations, ${assertions} assertions. Aucune base Supabase contactée.`);
} finally {
  await base.close();
}
