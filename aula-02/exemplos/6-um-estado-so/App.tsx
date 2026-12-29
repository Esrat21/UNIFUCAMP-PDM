import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

// Passo 6, para comparar com a etapa 5: um estado só, em App, usado pelos dois cartões.
type AvisoProps = {
  titulo: string
  local: string
  mensagem: string
  lido: boolean
  aoTocar: () => void
}

function AvisoCard({ titulo, local, mensagem, lido, aoTocar }: AvisoProps) {
  return (
    <View style={styles.cartao}>
      <Text style={styles.situacao}>{lido ? 'Lido' : 'Novo'}</Text>
      <Text style={styles.tituloAviso}>{titulo}</Text>
      <Text style={styles.local}>{local}</Text>
      <Text style={styles.mensagem}>{mensagem}</Text>

      <Pressable
        accessibilityRole="button"
        onPress={aoTocar}
        style={styles.botao}
      >
        <Text style={styles.textoBotao}>
          {lido ? 'Marcar como não lido' : 'Marcar como lido'}
        </Text>
      </Pressable>
    </View>
  )
}

export default function App() {
  // Um estado só, no pai, usado pelos dois cartões.
  const [lido, setLido] = useState(false)
  const trocar = () => setLido((anterior) => !anterior)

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
            lido={lido}
            aoTocar={trocar}
          />
          <AvisoCard
            titulo="Entrega da atividade"
            local="Sexta-feira, 22h"
            mensagem="Envie o trabalho pelo ambiente da disciplina."
            lido={lido}
            aoTocar={trocar}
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
  textoBotao: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
})
