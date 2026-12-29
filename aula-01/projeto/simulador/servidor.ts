import { guardar, ler } from '../armazenamento'

// Este arquivo faz o papel da internet e do servidor da faculdade. Nada sai do seu aparelho.

// O servidor confere quem está pedindo para publicar? A etapa 6 usa esta linha.
const CONFERE_QUEM_PEDE = false

export type Aviso = { id: string; titulo: string; quando: string }
export type Pedido = { numero?: number; texto: string }

export type Rede = 'ligada' | 'perde a resposta' | 'desligada'
export type Mural = 'sala 204' | 'sala 305' | 'sem avisos'

// O que o painel mostra e muda. Fica guardado para o servidor não zerar quando o app fecha.
export type Mundo = { rede: Rede; mural: Mural; recebidos: Pedido[] }

const INICIO: Mundo = { rede: 'ligada', mural: 'sala 204', recebidos: [] }
const ATIVIDADE: Aviso = { id: '2', titulo: 'Entrega da atividade', quando: 'Sexta-feira, 22h' }

const MURAIS: Record<Mural, Aviso[]> = {
  'sala 204': [{ id: '1', titulo: 'Aula de PDM', quando: 'Terça-feira, 19h, sala 204' }, ATIVIDADE],
  'sala 305': [{ id: '1', titulo: 'Mudança de sala', quando: 'Terça-feira, 19h, sala 305' }, ATIVIDADE],
  'sem avisos': [],
}

let mundo = INICIO
let avisarPainel: (novo: Mundo) => void = () => {}

export async function abrirMundo(aoMudar: (novo: Mundo) => void) {
  avisarPainel = aoMudar
  mudarMundo((await ler<Mundo>('simulador')) ?? INICIO)
}

export function mudarMundo(parte: Partial<Mundo>) {
  mundo = { ...mundo, ...parte }
  avisarPainel(mundo)
  guardar('simulador', mundo)
}

export function zerarMundo() {
  mudarMundo(INICIO)
}

// Todo pedido passa por aqui: demora um pouco e pode se perder na ida ou na volta.
async function pelaRede<Tipo>(atender: () => Tipo): Promise<Tipo> {
  await new Promise((continuar) => setTimeout(continuar, 700))
  if (mundo.rede === 'desligada') throw new Error('Sem resposta: o pedido não saiu do aparelho')
  const resposta = atender()
  if (mundo.rede === 'perde a resposta') {
    mudarMundo({ rede: 'ligada' }) // só a primeira resposta se perde
    throw new Error('Sem resposta: o pedido chegou, a confirmação não voltou')
  }
  return resposta
}

// O que o app pode pedir ao servidor. Isto é a API.
export const servidor = {
  listarAvisos: () => pelaRede(() => MURAIS[mundo.mural]),

  // Um pedido com número repetido já está guardado: basta confirmar de novo.
  receberPedido: (pedido: Pedido) =>
    pelaRede(() => {
      const repetido = pedido.numero !== undefined && mundo.recebidos.some((p) => p.numero === pedido.numero)
      if (!repetido) mudarMundo({ recebidos: [...mundo.recebidos, pedido] })
      return 'recebido'
    }),

  // 201: publicado. 403: esta pessoa não pode.
  publicar: (pessoa: string, titulo: string) =>
    pelaRede(() => {
      if (CONFERE_QUEM_PEDE && pessoa !== 'secretaria') return `403: ${pessoa} não pode publicar`
      return `201: "${titulo}" publicado`
    }),
}
