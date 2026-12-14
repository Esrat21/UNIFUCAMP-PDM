import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'

// As props descrevem o conteúdo que cada cartão recebe.
type AvisoProps = {
  titulo: string
  local: string
  mensagem: string
}

function AvisoCard({ titulo, local, mensagem }: AvisoProps) {
  // Cada cartão tem seu próprio estado. A leitura não é persistida.
  const [lido, setLido] = useState(false)

  // O segundo estilo só se aplica quando o aviso está lido.
  return (
    <View style={[styles.cartao, lido && styles.cartaoLido]}>
      <Text style={styles.etiqueta}>{lido ? 'LIDO' : 'NOVO AVISO'}</Text>
      <Text accessibilityRole="header" style={styles.tituloAviso}>{titulo}</Text>
      <Text style={styles.local}>{local}</Text>
      <Text style={styles.mensagem}>{mensagem}</Text>

      {/* O evento alterna o estado usando o valor anterior. */}
      <Pressable
        accessibilityRole="button"
        onPress={() => setLido((anterior) => !anterior)}
        style={({ pressed }) => [
          styles.botao,
          lido && styles.botaoLido,
          pressed && styles.pressionado,
        ]}
      >
        <Text style={[styles.textoBotao, lido && styles.textoBotaoLido]}>
          {lido ? 'Marcar como não lido' : 'Marcar como lido'}
        </Text>
      </Pressable>
    </View>
  )
}

export default function App() {
  return (
    <SafeAreaProvider>
      {/* A área segura evita regiões ocupadas pelo sistema. */}
      <SafeAreaView style={styles.tela}>
        <StatusBar style="dark" />
        <ScrollView contentContainerStyle={styles.conteudo}>
          <Text style={styles.selo}>MURAL ACADÊMICO</Text>
          <Text accessibilityRole="header" style={styles.titulo}>Avisos do Campus</Text>
          <Text style={styles.subtitulo}>Informações da turma em um só lugar.</Text>

          {/* Para o desafio, reutilize AvisoCard com outras props. */}
          <AvisoCard
            titulo="Mudança de sala"
            local="Hoje, 19h • Sala 204"
            mensagem="A aula de PDM será no segundo andar."
          />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

// Os estilos ficam fora dos componentes e são reaproveitados.
const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#F6F5EC' },
  conteudo: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    padding: 24,
    paddingBottom: 32,
    gap: 12,
  },
  selo: { color: '#146754', fontSize: 12, fontWeight: '700', letterSpacing: 2 },
  titulo: { color: '#162C2C', fontSize: 32, fontWeight: '700' },
  subtitulo: { color: '#43605B', fontSize: 16, marginBottom: 12 },
  cartao: {
    backgroundColor: '#FFFFFF',
    borderColor: '#BACFC4',
    borderWidth: 1,
    borderRadius: 18,
    padding: 20,
    gap: 10,
  },
  cartaoLido: { backgroundColor: '#DFEEE3' },
  etiqueta: { color: '#146754', fontSize: 12, fontWeight: '700' },
  tituloAviso: { color: '#162C2C', fontSize: 22, fontWeight: '700' },
  local: { color: '#146754', fontSize: 15, fontWeight: '700' },
  mensagem: { color: '#43605B', fontSize: 16, lineHeight: 23 },
  botao: {
    backgroundColor: '#146754',
    borderRadius: 12,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
    marginTop: 6,
  },
  botaoLido: { backgroundColor: '#D7E8DE' },
  pressionado: { opacity: 0.75 },
  textoBotao: { color: '#FFFFFF', fontSize: 15, fontWeight: '700', textAlign: 'center' },
  textoBotaoLido: { color: '#162C2C' },
})
