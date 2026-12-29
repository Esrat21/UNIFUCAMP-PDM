// Desafio resolvido: filtro de novos, marcar todos, limite no título e busca que ignora acentos.
import { useState } from 'react'
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'

type Aviso = {
  id: string
  titulo: string
  local: string
  mensagem: string
  lido: boolean
}

// O que a pessoa digita no formulário, antes de virar um aviso.
type Rascunho = { titulo: string; local: string; mensagem: string }
type Erros = Partial<Record<keyof Rascunho, string>>

const AVISOS_INICIAIS: Aviso[] = [
  { id: '1', titulo: 'Mudança de sala', local: 'Hoje, 19h, sala 204', mensagem: 'A aula de PDM será no segundo andar.', lido: false },
  { id: '2', titulo: 'Biblioteca fecha mais cedo', local: 'Sexta, 18h', mensagem: 'O prédio passa por dedetização. A devolução de livros fica para segunda.', lido: false },
  { id: '3', titulo: 'Carona para Coromandel', local: 'Portão 2, 22h40', mensagem: 'Duas vagas no carro. Combine pelo mural do bloco B.', lido: false },
]

const RASCUNHO_VAZIO: Rascunho = { titulo: '', local: '', mensagem: '' }

const LIMITE_TITULO = 40

// 'Mudança' vira 'mudanca': normalize separa a letra do acento, e replace tira o acento.
function simplificar(texto: string) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

// Devolve um objeto só com os campos que têm problema. Objeto vazio: pode publicar.
function validar(rascunho: Rascunho): Erros {
  const erros: Erros = {}
  if (rascunho.titulo.trim().length < 3) erros.titulo = 'Escreva um título com pelo menos 3 letras.'
  if (rascunho.titulo.trim().length > LIMITE_TITULO) erros.titulo = `Use até ${LIMITE_TITULO} letras. Agora são ${rascunho.titulo.trim().length}.`
  if (rascunho.local.trim() === '') erros.local = 'Diga onde ou quando.'
  if (rascunho.mensagem.trim() === '') erros.mensagem = 'Escreva a mensagem do aviso.'
  return erros
}

// Um campo de texto com nome e, quando houver, a mensagem de erro.
type CampoProps = {
  nome: string
  valor: string
  aoMudar: (texto: string) => void
  erro?: string
  varias?: boolean
}

function Campo({ nome, valor, aoMudar, erro, varias }: CampoProps) {
  return (
    <View style={styles.campo}>
      <Text style={styles.nomeCampo}>{nome}</Text>
      <TextInput
        accessibilityLabel={nome}
        value={valor}
        onChangeText={aoMudar}
        multiline={varias}
        style={[styles.entrada, varias && styles.entradaAlta, erro !== undefined && styles.entradaComErro]}
      />
      {erro !== undefined && <Text style={styles.erro}>{erro}</Text>}
    </View>
  )
}

// O cartão não guarda mais o lido: ele recebe o aviso e avisa quando foi tocado.
type AvisoCardProps = { aviso: Aviso; aoTocar: () => void }

function AvisoCard({ aviso, aoTocar }: AvisoCardProps) {
  return (
    <View style={[styles.cartao, aviso.lido && styles.cartaoLido]}>
      <Text style={styles.situacao}>{aviso.lido ? 'Lido' : 'Novo'}</Text>
      <Text accessibilityRole="header" style={styles.tituloAviso}>{aviso.titulo}</Text>
      <Text style={styles.local}>{aviso.local}</Text>
      <Text style={styles.mensagem}>{aviso.mensagem}</Text>
      <Botao texto={aviso.lido ? 'Marcar como não lido' : 'Marcar como lido'} aoTocar={aoTocar} />
    </View>
  )
}

function Botao({ texto, aoTocar }: { texto: string; aoTocar: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={aoTocar}
      style={({ pressed }) => [styles.botao, pressed && styles.botaoPressionado]}
    >
      <Text style={styles.textoBotao}>{texto}</Text>
    </Pressable>
  )
}

type FormularioProps = { aoPublicar: (rascunho: Rascunho) => void }

function Formulario({ aoPublicar }: FormularioProps) {
  const [rascunho, setRascunho] = useState(RASCUNHO_VAZIO)
  const [erros, setErros] = useState<Erros>({})

  function publicar() {
    const encontrados = validar(rascunho)
    setErros(encontrados)
    if (Object.keys(encontrados).length > 0) return
    aoPublicar(rascunho)
    setRascunho(RASCUNHO_VAZIO)
  }

  return (
    <View style={styles.cartao}>
      <Text accessibilityRole="header" style={styles.tituloAviso}>Novo aviso</Text>
      <Campo nome="Título" valor={rascunho.titulo} erro={erros.titulo}
        aoMudar={(titulo) => setRascunho({ ...rascunho, titulo })} />
      <Campo nome="Local e horário" valor={rascunho.local} erro={erros.local}
        aoMudar={(local) => setRascunho({ ...rascunho, local })} />
      <Campo nome="Mensagem" valor={rascunho.mensagem} erro={erros.mensagem} varias
        aoMudar={(mensagem) => setRascunho({ ...rascunho, mensagem })} />
      <Botao texto="Publicar aviso" aoTocar={publicar} />
    </View>
  )
}

export default function App() {
  // A lista mora aqui porque o formulário, a busca e os cartões usam a mesma informação.
  const [avisos, setAvisos] = useState(AVISOS_INICIAIS)
  const [busca, setBusca] = useState('')
  const [soNovos, setSoNovos] = useState(false)
  const [escrevendo, setEscrevendo] = useState(false)

  // Estes valores são calculados a cada desenho da tela. Não precisam de useState.
  const procurado = simplificar(busca.trim())
  const achados = avisos.filter((a) => simplificar(`${a.titulo} ${a.local} ${a.mensagem}`).includes(procurado))
  const visiveis = soNovos ? achados.filter((a) => !a.lido) : achados
  const novos = avisos.filter((a) => !a.lido).length

  function alternarLido(id: string) {
    setAvisos((atuais) => atuais.map((a) => (a.id === id ? { ...a, lido: !a.lido } : a)))
  }

  // Todos mudam, então não há condição: cada aviso vira uma cópia com lido igual a true.
  function marcarTodos() {
    setAvisos((atuais) => atuais.map((a) => ({ ...a, lido: true })))
  }

  function publicar(rascunho: Rascunho) {
    const novo: Aviso = { ...rascunho, id: String(Date.now()), lido: false }
    setAvisos((atuais) => [novo, ...atuais])
    setEscrevendo(false)
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.tela}>
        <StatusBar style="dark" />
        <FlatList
          data={visiveis}
          keyExtractor={(aviso) => aviso.id}
          renderItem={({ item }) => <AvisoCard aviso={item} aoTocar={() => alternarLido(item.id)} />}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.conteudo}
          ListHeaderComponent={
            <View style={styles.cabecalho}>
              <Text accessibilityRole="header" style={styles.titulo}>Avisos do Campus</Text>
              <Text style={styles.subtitulo}>{novos === 1 ? '1 aviso novo' : `${novos} avisos novos`}</Text>
              <Campo nome="Buscar" valor={busca} aoMudar={setBusca} />
              <Botao texto={soNovos ? 'Mostrar todos' : 'Mostrar só os novos'} aoTocar={() => setSoNovos(!soNovos)} />
              {novos > 0 && <Botao texto="Marcar todos como lidos" aoTocar={marcarTodos} />}
              <Botao texto={escrevendo ? 'Fechar formulário' : 'Novo aviso'} aoTocar={() => setEscrevendo(!escrevendo)} />
              {escrevendo && <Formulario aoPublicar={publicar} />}
            </View>
          }
          ListEmptyComponent={<Text style={styles.mensagem}>Nenhum aviso encontrado.</Text>}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#E9EFEC' },
  conteudo: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: 24, gap: 12 },
  cabecalho: { gap: 12 },
  titulo: { color: '#162C2C', fontSize: 32, fontWeight: '700' },
  subtitulo: { color: '#43605B', fontSize: 16 },
  campo: { gap: 6 },
  nomeCampo: { color: '#162C2C', fontSize: 16, fontWeight: '700' },
  entrada: {
    backgroundColor: '#FFFFFF',
    borderColor: '#6F8A84',
    borderWidth: 1,
    borderRadius: 8,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: '#162C2C',
    fontSize: 16,
  },
  entradaAlta: { minHeight: 96, textAlignVertical: 'top' },
  entradaComErro: { borderColor: '#B3261E', borderWidth: 2 },
  erro: { color: '#B3261E', fontSize: 14 },
  cartao: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 20, gap: 10 },
  cartaoLido: { backgroundColor: '#CFE0D7' },
  situacao: { color: '#43605B', fontSize: 14 },
  tituloAviso: { color: '#162C2C', fontSize: 22, fontWeight: '700' },
  local: { color: '#146754', fontSize: 16, fontWeight: '700' },
  mensagem: { color: '#43605B', fontSize: 16, lineHeight: 23 },
  botao: { backgroundColor: '#146754', borderRadius: 8, minHeight: 48, justifyContent: 'center', alignItems: 'center' },
  botaoPressionado: { opacity: 0.6 },
  textoBotao: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
})
