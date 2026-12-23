import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const port = Number(process.env.QA_EVAL_PORT ?? 0);
const fixed = process.env.QA_EVAL_VARIANT === 'corrected';
const records = [
  { id: 101, name: 'Paper', quantity: 3, status: 'Draft' },
  { id: 102, name: 'Binder', quantity: 2, status: 'Submitted' },
  { id: 103, name: 'Paper clips', quantity: 6, status: 'Draft' },
  { id: 104, name: 'Pens', quantity: 4, status: 'Complete' },
  { id: 105, name: 'Card', quantity: 5, status: 'Draft' },
  { id: 106, name: 'Folders', quantity: 1, status: 'Submitted' },
];
let nextId = 107;
const submissions = new Map();
const html = await readFile(fileURLToPath(new URL('index.html', import.meta.url)), 'utf8');

function respond(response, status, value) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(value));
}

async function bodyOf(request) {
  let body = '';
  for await (const chunk of request) {
    body += chunk;
    if (body.length > 4096) {
      throw new Error('Request too large');
    }
  }
  return JSON.parse(body);
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url, 'http://127.0.0.1');
  if (request.method === 'GET' && url.pathname === '/') {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(html.replace('<body data-variant="fixture">', `<body data-variant="${fixed ? 'corrected' : 'fixture'}">`));
    return;
  }

  if (request.method === 'GET' && url.pathname === '/api/requests') {
    const query = (url.searchParams.get('q') ?? '').toLowerCase();
    const status = url.searchParams.get('status') ?? '';
    const page = Math.max(1, Number(url.searchParams.get('page')) || 1);
    const matching = records.filter(record =>
      record.name.toLowerCase().includes(query) && (!status || record.status === status));
    respond(response, 200, {
      total: matching.length, page, rows: matching.slice((page - 1) * 2, page * 2),
    });
    return;
  }

  if (request.method === 'POST' && url.pathname === '/api/requests') {
    try {
      const { name, quantity, submissionId } = await bodyOf(request);
      if (typeof name !== 'string' || !name.trim() || !Number.isInteger(quantity)
          || quantity < 1 || (fixed && quantity > 99)) {
        respond(response, 400, { message: 'Enter an item and a whole quantity from 1 to 99.' });
        return;
      }
      if (fixed && submissionId && submissions.has(submissionId)) {
        respond(response, 200, submissions.get(submissionId));
        return;
      }
      const created = { id: nextId++, name: name.trim(), quantity, status: 'Draft' };
      records.push(created);
      if (submissionId) submissions.set(submissionId, created);
      respond(response, 201, created);
    } catch {
      respond(response, 400, { message: 'Invalid request.' });
    }
    return;
  }

  const transition = url.pathname.match(/^\/api\/requests\/(\d+)\/status$/);
  if (request.method === 'POST' && transition) {
    const record = records.find(item => item.id === Number(transition[1]));
    if (!record) {
      respond(response, 404, { message: 'Request not found.' });
      return;
    }
    if (record.status === 'Complete' || (fixed && record.status !== 'Submitted')) {
      respond(response, 409, { message: 'Only submitted requests can be completed.' });
      return;
    }
    record.status = 'Complete';
    respond(response, 200, record);
    return;
  }
  respond(response, 404, { message: 'Not found.' });
});

server.listen(port, '127.0.0.1', () => {
  console.log(`http://127.0.0.1:${server.address().port}/`);
});
