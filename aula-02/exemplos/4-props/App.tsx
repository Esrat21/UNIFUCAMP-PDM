import { StyleSheet, Text, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

// Passo 4: o cartão virou um componente. As props são o que ele recebe.
type AvisoProps = {
  titulo: string
  local: string
  mensagem: string
}

function AvisoCard({ titulo, local, mensagem }: AvisoProps) {
  return (
    <View style={styles.cartao}>
      <Text style={styles.tituloAviso}>{titulo}</Text>
      <Text style={styles.local}>{local}</Text>
      <Text style={styles.mensagem}>{mensagem}</Text>
    </View>
  )
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.tela}>
        <View style={styles.conteudo}>
          <Text style={styles.titulo}>Avisos do Campus</Text>
          <Text style={styles.subtitulo}>Turma de PDM</Text>

          <AvisoCard
            titulo="Mudança de sala"
            local="Hoje, 19h, sala 204"
            mensagem="A aula de PDM será no segundo andar."
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#E9EFEC' },
  conteudo: { padding: 24, gap: 12 },
  titulo: { color: '#162C2C', fontSize: 32, fontWeight: '700' },
  subtitulo: { color: '#43605B', fontSize: 16 },
  cartao: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 20, gap: 10 },
  tituloAviso: { color: '#162C2C', fontSize: 22, fontWeight: '700' },
  local: { color: '#146754', fontSize: 16, fontWeight: '700' },
  mensagem: { color: '#43605B', fontSize: 16, lineHeight: 23 },
})
