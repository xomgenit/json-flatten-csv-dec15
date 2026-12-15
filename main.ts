// Fastest nested JSON flattener to dotted-column CSV (Node stdlib only).
//
// One JSON.parse, one recursive walk per row. Each row flattens into a
// flat [column, cell, column, cell, ...] list while a Map collects every
// column name seen (a Map, so keys like __proto__ or constructor are
// ordinary names). Column names then sort with JavaScript's default
// string order, each name gets its final position, and the table is
// built as one string: header first, then each row's cells placed by
// position into a pre-sized array of empty strings.
//
// Cell forms: a string is its decoded text, a number or boolean is its
// JSON.stringify form, null and missing are empty, an array is its
// compact JSON.stringify text, and an empty object names no column.
// A field is quoted exactly when it holds a comma, a double quote, an
// LF or a CR, with inner quotes doubled; every line ends with one LF.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir)[0];
const rows = JSON.parse(readFileSync(inDir + '/' + name, 'utf8'));

const columns = new Map();
const flat = new Array(rows.length);

function walk(obj, prefix, cells) {
  for (const key of Object.keys(obj)) {
    const value = obj[key];
    const column = prefix === '' ? key : prefix + '.' + key;
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      walk(value, column, cells);
    } else {
      if (!columns.has(column)) columns.set(column, 0);
      cells.push(column,
        value === null ? '' :
        typeof value === 'string' ? value :
        Array.isArray(value) ? JSON.stringify(value) :
        String(value));
    }
  }
}

for (let i = 0; i < rows.length; i++) {
  const cells = [];
  walk(rows[i], '', cells);
  flat[i] = cells;
}

const names = [...columns.keys()].sort();
for (let i = 0; i < names.length; i++) columns.set(names[i], i);

const NEEDS_QUOTE = /[",\n\r]/;
function field(text) {
  return NEEDS_QUOTE.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
}

let out = names.map(field).join(',') + '\n';
const line = new Array(names.length);
for (let i = 0; i < flat.length; i++) {
  line.fill('');
  const cells = flat[i];
  for (let j = 0; j < cells.length; j += 2) {
    line[columns.get(cells[j])] = field(cells[j + 1]);
  }
  out += line.join(',') + '\n';
}

const outName = name.endsWith('.in') ? name.slice(0, -3) + '.out' : name + '.out';
writeFileSync(outDir + '/' + outName, out);
