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

// Os dados saíram da tela. Para ter mais um aviso, basta mais uma linha aqui.
const AVISOS_INICIAIS: Aviso[] = [
  { id: '1', titulo: 'Mudança de sala', local: 'Hoje, 19h, sala 204', mensagem: 'A aula de PDM será no segundo andar.', lido: false },
  { id: '2', titulo: 'Biblioteca fecha mais cedo', local: 'Sexta, 18h', mensagem: 'O prédio passa por dedetização. A devolução de livros fica para segunda.', lido: false },
  { id: '3', titulo: 'Carona para Coromandel', local: 'Portão 2, 22h40', mensagem: 'Duas vagas no carro. Combine pelo mural do bloco B.', lido: false },
]

// O cartão não guarda mais o lido: ele recebe o aviso e avisa quando foi tocado.
type AvisoCardProps = { aviso: Aviso; aoTocar: () => void }

function AvisoCard({ aviso, aoTocar }: AvisoCardProps) {
  return (
    <View style={[styles.cartao, aviso.lido && styles.cartaoLido]}>
      <Text style={styles.situacao}>{aviso.lido ? 'Lido' : 'Novo'}</Text>
      <Text accessibilityRole="header" style={styles.tituloAviso}>{aviso.titulo}</Text>
      <Text style={styles.local}>{aviso.local}</Text>
      <Text style={styles.mensagem}>{aviso.mensagem}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={aoTocar}
        style={({ pressed }) => [styles.botao, pressed && styles.botaoPressionado]}
      >
        <Text style={styles.textoBotao}>
          {aviso.lido ? 'Marcar como não lido' : 'Marcar como lido'}
        </Text>
      </Pressable>
    </View>
  )
}

export default function App() {
  // A lista mora aqui porque a busca, a contagem e os cartões usam a mesma informação.
  const [avisos, setAvisos] = useState(AVISOS_INICIAIS)
  const [busca, setBusca] = useState('')

  // Estes valores são calculados a cada desenho da tela. Não precisam de useState.
  const procurado = busca.trim().toLowerCase()
  const visiveis = avisos.filter((a) => `${a.titulo} ${a.local} ${a.mensagem}`.toLowerCase().includes(procurado))
  const novos = avisos.filter((a) => !a.lido).length

  function alternarLido(id: string) {
    setAvisos((atuais) => atuais.map((a) => (a.id === id ? { ...a, lido: !a.lido } : a)))
  }

  return (
    <SafeAreaProvider>
      {/* A área segura desvia da câmera e da barra do sistema. */}
      <SafeAreaView style={styles.tela}>
        <StatusBar style="dark" />
        <FlatList
          data={visiveis}
          keyExtractor={(aviso) => aviso.id}
          renderItem={({ item }) => <AvisoCard aviso={item} aoTocar={() => alternarLido(item.id)} />}
          contentContainerStyle={styles.conteudo}
          ListHeaderComponent={
            <View style={styles.cabecalho}>
              <Text accessibilityRole="header" style={styles.titulo}>Avisos do Campus</Text>
              <Text style={styles.subtitulo}>{novos === 1 ? '1 aviso novo' : `${novos} avisos novos`}</Text>
              <View style={styles.campo}>
                <Text style={styles.nomeCampo}>Buscar</Text>
                <TextInput
                  accessibilityLabel="Buscar"
                  value={busca}
                  onChangeText={setBusca}
                  style={styles.entrada}
                />
              </View>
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
  conteudo: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    padding: 24,
    gap: 12,
  },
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
  cartao: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 20, gap: 10 },
  cartaoLido: { backgroundColor: '#CFE0D7' },
  situacao: { color: '#43605B', fontSize: 14 },
  tituloAviso: { color: '#162C2C', fontSize: 22, fontWeight: '700' },
  local: { color: '#146754', fontSize: 16, fontWeight: '700' },
  mensagem: { color: '#43605B', fontSize: 16, lineHeight: 23 },
  botao: {
    backgroundColor: '#146754',
    borderRadius: 8,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoPressionado: { opacity: 0.6 },
  textoBotao: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
})
