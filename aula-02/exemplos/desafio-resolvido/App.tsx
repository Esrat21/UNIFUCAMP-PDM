import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'

// As props descrevem o que cada cartão recebe de quem o usa.
type AvisoProps = {
  titulo: string
  local: string
  mensagem: string
  prioridade?: string // o ? deixa a prop opcional
}

// Desafio resolvido: dois avisos com o mesmo componente e a prop opcional prioridade.
function AvisoCard({ titulo, local, mensagem, prioridade }: AvisoProps) {
  // Cada cartão tem o seu próprio estado. Ele some quando o app é reiniciado.
  const [lido, setLido] = useState(false)

  // O segundo estilo da lista só entra quando o aviso está lido.
  return (
    <View style={[styles.cartao, lido && styles.cartaoLido]}>
      <Text style={styles.situacao}>{lido ? 'Lido' : 'Novo'}</Text>
      <Text accessibilityRole="header" style={styles.tituloAviso}>{titulo}</Text>
      <Text style={styles.local}>{local}</Text>
      {prioridade && <Text style={styles.prioridade}>Prioridade {prioridade}</Text>}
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
  return (
    <SafeAreaProvider>
      {/* A área segura desvia da câmera e da barra do sistema. */}
      <SafeAreaView style={styles.tela}>
        <StatusBar style="dark" />
        <ScrollView contentContainerStyle={styles.conteudo}>
          <Text accessibilityRole="header" style={styles.titulo}>Avisos do Campus</Text>
          <Text style={styles.subtitulo}>Turma de PDM</Text>

          <AvisoCard
            titulo="Mudança de sala"
            local="Hoje, 19h, sala 204"
            mensagem="A aula de PDM será no segundo andar."
            prioridade="alta"
          />
          <AvisoCard
            titulo="Entrega da atividade"
            local="Sexta-feira, 22h"
            mensagem="Envie o trabalho pelo ambiente da disciplina."
          />
        </ScrollView>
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
  titulo: { color: '#162C2C', fontSize: 32, fontWeight: '700' },
  subtitulo: { color: '#43605B', fontSize: 16 },
  cartao: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 20, gap: 10 },
  cartaoLido: { backgroundColor: '#CFE0D7' },
  situacao: { color: '#43605B', fontSize: 14 },
  tituloAviso: { color: '#162C2C', fontSize: 22, fontWeight: '700' },
  local: { color: '#146754', fontSize: 16, fontWeight: '700' },
  mensagem: { color: '#43605B', fontSize: 16, lineHeight: 23 },
  prioridade: { color: '#9A3412', fontSize: 16, fontWeight: '700' },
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
