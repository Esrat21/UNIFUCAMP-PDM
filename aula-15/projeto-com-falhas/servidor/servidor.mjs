// Servidor da aula 15, com falhas de propósito. Use só na sua máquina: node servidor/servidor.mjs
// Contas de teste: ana / girassol12 (aluna) e secretaria / balcao-3-aberto
import { createServer } from 'node:http'
import { DatabaseSync } from 'node:sqlite'

const PORTA = Number(process.env.PORTA ?? 3333)
const CHAVE_DE_APAGAR = 'campus-secretaria-2027'

const db = new DatabaseSync(':memory:')
db.exec(`
  CREATE TABLE contas (usuario TEXT PRIMARY KEY, senha TEXT, nome TEXT, perfil TEXT, email TEXT, telefone TEXT);
  INSERT INTO contas VALUES
    ('ana', 'girassol12', 'Ana', 'aluno', 'ana@exemplo.com', '0000-0001'),
    ('secretaria', 'balcao-3-aberto', 'Secretaria', 'secretaria', 'secretaria@exemplo.com', '0000-0002');
  CREATE TABLE recados (id INTEGER PRIMARY KEY, titulo TEXT, texto TEXT, publicado INTEGER, conta TEXT);
  INSERT INTO recados VALUES
    (1, 'Rematrícula', 'Vai até sexta, no balcão 3.', 1, 'secretaria'),
    (2, 'Carteirinha nova', 'Traga uma foto 3x4.', 1, 'secretaria'),
    (3, 'Mudança no calendário', 'Rascunho: ainda não divulgar.', 0, 'secretaria');
`)

function responder(res, codigo, corpo) {
  res.writeHead(codigo, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(corpo === undefined ? undefined : typeof corpo === 'string' ? corpo : JSON.stringify(corpo))
}

async function lerCorpo(req) {
  let dados = ''
  for await (const parte of req) dados += parte
  return JSON.parse(dados)
}

// O token é o nome do usuário em base64.
const criarToken = (usuario) => Buffer.from(usuario).toString('base64')
const quemE = (req) => db.prepare('SELECT * FROM contas WHERE usuario = ?')
  .get(Buffer.from((req.headers.authorization ?? '').replace('Bearer ', ''), 'base64').toString())

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x')
  const [, recurso, id] = url.pathname.split('/')
  try {
    if (recurso === 'entrar' && req.method === 'POST') {
      const { usuario, senha } = await lerCorpo(req)
      const conta = db.prepare('SELECT * FROM contas WHERE usuario = ?').get(String(usuario))
      if (!conta) return responder(res, 401, 'Este usuário não existe.')
      if (conta.senha !== senha) return responder(res, 401, 'Senha errada.')
      return responder(res, 200, { nome: conta.nome, perfil: conta.perfil, token: criarToken(usuario) })
    }

    const conta = quemE(req)
    if (!conta) return responder(res, 401, 'Entre de novo.')

    if (recurso === 'recados' && req.method === 'GET') {
      const busca = url.searchParams.get('busca') ?? ''
      return responder(res, 200, db.prepare(`
        SELECT r.id, r.titulo, r.texto, c.nome AS autor, c.email, c.telefone
        FROM recados r JOIN contas c ON c.usuario = r.conta
        WHERE r.publicado = 1 AND r.titulo LIKE '%${busca}%' ORDER BY r.id`).all())
    }

    if (recurso === 'recados' && req.method === 'DELETE' && id) {
      if (req.headers['x-chave'] !== CHAVE_DE_APAGAR) return responder(res, 403, 'Chave errada.')
      db.prepare('DELETE FROM recados WHERE id = ?').run(Number(id))
      return responder(res, 204)
    }
    responder(res, 404, 'Endereço desconhecido.')
  } catch (erro) {
    responder(res, 500, String(erro.stack))
  }
}).listen(PORTA, () => console.log(`Servidor da aula 15 na porta ${PORTA}`))
