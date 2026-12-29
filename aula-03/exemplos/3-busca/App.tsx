import { useState } from 'react'
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'

type Aviso = {
  id: string
  titulo: string
  local: string
  mensagem: string
}

// Os dados saíram da tela. Para ter mais um aviso, basta mais uma linha aqui.
const AVISOS_INICIAIS: Aviso[] = [
  { id: '1', titulo: 'Mudança de sala', local: 'Hoje, 19h, sala 204', mensagem: 'A aula de PDM será no segundo andar.' },
  { id: '2', titulo: 'Biblioteca fecha mais cedo', local: 'Sexta, 18h', mensagem: 'O prédio passa por dedetização. A devolução de livros fica para segunda.' },
  { id: '3', titulo: 'Carona para Coromandel', local: 'Portão 2, 22h40', mensagem: 'Duas vagas no carro. Combine pelo mural do bloco B.' },
]

// As props descrevem o que cada cartão recebe de quem o usa.
type AvisoProps = {
  titulo: string
  local: string
  mensagem: string
}

function AvisoCard({ titulo, local, mensagem }: AvisoProps) {
  // Cada cartão tem o seu próprio estado. Ele some quando o app é reiniciado.
  const [lido, setLido] = useState(false)

  // O segundo estilo da lista só entra quando o aviso está lido.
  return (
    <View style={[styles.cartao, lido && styles.cartaoLido]}>
      <Text style={styles.situacao}>{lido ? 'Lido' : 'Novo'}</Text>
      <Text accessibilityRole="header" style={styles.tituloAviso}>{titulo}</Text>
      <Text style={styles.local}>{local}</Text>
      <Text style={styles.mensagem}>{mensagem}</Text>

      {/* O toque troca o estado usando o valor anterior. */}
      <Pressable
        accessibilityRole="button"
        onPress={() => setLido((anterior) => !anterior)}
        style={({ pressed }) => [styles.botao, pressed && styles.botaoPressionado]}
      >
        <Text style={styles.textoBotao}>
          {lido ? 'Marcar como não lido' : 'Marcar como lido'}
        </Text>
      </Pressable>
    </View>
  )
}

export default function App() {
  const [busca, setBusca] = useState('')

  // A lista filtrada é calculada a cada desenho da tela. Não precisa de useState.
  const procurado = busca.trim().toLowerCase()
  const visiveis = AVISOS_INICIAIS.filter((a) => `${a.titulo} ${a.local} ${a.mensagem}`.toLowerCase().includes(procurado))

  return (
    <SafeAreaProvider>
      {/* A área segura desvia da câmera e da barra do sistema. */}
      <SafeAreaView style={styles.tela}>
        <StatusBar style="dark" />
        <FlatList
          data={visiveis}
          keyExtractor={(aviso) => aviso.id}
          renderItem={({ item }) => (
            <AvisoCard titulo={item.titulo} local={item.local} mensagem={item.mensagem} />
          )}
          contentContainerStyle={styles.conteudo}
          ListHeaderComponent={
            <View style={styles.cabecalho}>
              <Text accessibilityRole="header" style={styles.titulo}>Avisos do Campus</Text>
              <Text style={styles.subtitulo}>Turma de PDM</Text>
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
