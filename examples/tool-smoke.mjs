import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { promisify } from 'node:util';

const execute = promisify(execFile);
const curl = process.env.QA_SMOKE_CURL;
const chrome = process.env.QA_SMOKE_CHROME;
const python = process.env.QA_SMOKE_PYTHON;
const inventory = { id: 'sample', available: 3 };
const requestTimeout = 10_000;

const server = createServer((request, response) => {
  switch (request.url) {
    case '/':
      response.setHeader('Content-Type', 'text/html; charset=utf-8');
      response.end(`<!doctype html><html lang="en"><meta charset="utf-8">
        <title>QA inventory fixture</title><h1>Inventory</h1>
        <output id="stock">Loading</output>
        <script>document.querySelector('#stock').textContent = 1 + 2;</script></html>`);
      break;
    case '/api/inventory/sample':
      response.setHeader('Content-Type', 'application/json');
      response.end(JSON.stringify(inventory));
      break;
    default:
      response.writeHead(404, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ error: 'not found' }));
  }
});

let baseUrl;

before(async () => {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server.listening) {
    const closed = once(server, 'close');
    server.close();
    server.closeAllConnections();
    await closed;
  }
});

test('Node runner verifies the HTTP contract and missing-record response', async () => {
  const response = await fetch(`${baseUrl}/api/inventory/sample`, {
    signal: AbortSignal.timeout(requestTimeout),
  });
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /application\/json/);
  assert.deepEqual(await response.json(), { id: 'sample', available: 3 });

  const missing = await fetch(`${baseUrl}/api/inventory/missing`, {
    signal: AbortSignal.timeout(requestTimeout),
  });
  assert.equal(missing.status, 404);
  assert.deepEqual(await missing.json(), { error: 'not found' });
});

test('curl retrieves the API status and JSON body', { skip: !curl && 'QA_SMOKE_CURL is unset' }, async (context) => {
  const { stdout: version } = await execute(curl, ['--version'], { timeout: requestTimeout });
  const { stdout } = await execute(curl, [
    '-q', '--noproxy', '*', '--silent', '--show-error', '--max-time', '10',
    '--write-out', '\n%{http_code}', `${baseUrl}/api/inventory/sample`,
  ], { timeout: requestTimeout + 1_000 });
  const [body, status] = stdout.split(/\r?\n/);
  assert.equal(status, '200');
  assert.deepEqual(JSON.parse(body), { id: 'sample', available: 3 });
  context.diagnostic(version.split(/\r?\n/)[0]);
  context.diagnostic(`HTTP ${status} ${body}`);
});

test('Chrome renders the fixture and saves a full viewport PNG', { skip: !chrome && 'QA_SMOKE_CHROME is unset' }, async (context) => {
  const temporaryDirectory = await mkdtemp(join(tmpdir(), 'qa-browser-'));
  try {
    const profile = `--user-data-dir=${join(temporaryDirectory, 'profile')}`;
    const args = ['--headless', profile, '--no-first-run', '--disable-background-networking', '--no-proxy-server', '--window-size=800,600'];
    const { stdout } = await execute(chrome, [...args, '--dump-dom', baseUrl], { timeout: 30_000 });
    assert.match(stdout, /<output id="stock">3<\/output>/);

    const screenshot = join(temporaryDirectory, 'inventory.png');
    await execute(chrome, [...args, `--screenshot=${screenshot}`, baseUrl], { timeout: 30_000 });
    const png = await readFile(screenshot);
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(png.readUInt32BE(16), 800);
    assert.equal(png.readUInt32BE(20), 600);
    context.diagnostic(`DOM stock=3, viewport PNG 800×600 (${png.length} bytes)`);
  } finally {
    await rm(temporaryDirectory, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
});

test('SQLite opens a temporary inventory database in read-only mode', { skip: !python && 'QA_SMOKE_PYTHON is unset' }, async (context) => {
  const { stdout } = await execute(python, ['-c', `
from pathlib import Path
from tempfile import TemporaryDirectory
import sqlite3

with TemporaryDirectory(prefix='qa-sqlite-') as folder:
    uri = (Path(folder) / 'inventory.db').as_uri()
    with sqlite3.connect(uri, uri=True) as fixture:
        fixture.execute('CREATE TABLE inventory (id TEXT PRIMARY KEY, available INTEGER)')
        fixture.execute('INSERT INTO inventory VALUES (?, ?)', ('sample', 3))
    fixture.close()
    with sqlite3.connect(uri + '?mode=ro', uri=True) as connection:
        row = connection.execute('SELECT available FROM inventory WHERE id = ?', ('sample',)).fetchone()
        assert row == (3,), row
        try:
            connection.execute('UPDATE inventory SET available = 0')
        except sqlite3.OperationalError as error:
            assert error.sqlite_errorcode == sqlite3.SQLITE_READONLY, error
        else:
            raise AssertionError('Expected SQLite to reject the write')
        print(f'SQLite {sqlite3.sqlite_version}: available={row[0]}, write rejected as SQLITE_READONLY')
    connection.close()
`], { timeout: requestTimeout });
  context.diagnostic(stdout.trim());
});
