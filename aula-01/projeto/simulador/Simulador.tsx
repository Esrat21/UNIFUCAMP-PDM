import { useEffect, useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import AsyncStorage from '@react-native-async-storage/async-storage'
import App from '../App'
import { abrirMundo, mudarMundo, Mundo, Mural, Rede, zerarMundo } from './servidor'

// Você não precisa mudar este arquivo. Ele controla a rede e o servidor de mentira.

const REDES: Rede[] = ['ligada', 'perde a resposta', 'desligada']
const MURAIS: Mural[] = ['sala 204', 'sala 305', 'sem avisos']

export default function Simulador() {
  const [mundo, setMundo] = useState<Mundo | null>(null)
  // Trocar a key faz o React jogar o App fora e montar outro: a memória dele some.
  const [abertura, setAbertura] = useState(1)

  useEffect(() => {
    abrirMundo(setMundo)
  }, [])

  async function comecarDeNovo() {
    await AsyncStorage.clear()
    zerarMundo()
    setAbertura((anterior) => anterior + 1)
  }

  if (mundo === null) return null

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.tela}>
        <StatusBar style="dark" />
        <View style={styles.app}>
          <App key={abertura} />
        </View>

        <View style={styles.painel}>
          <Opcoes nome="Rede" opcoes={REDES} atual={mundo.rede} aoEscolher={(rede) => mudarMundo({ rede })} />
          <Opcoes nome="Servidor" opcoes={MURAIS} atual={mundo.mural} aoEscolher={(mural) => mudarMundo({ mural })} />
          <Text style={styles.recebidos}>
            Pedidos na secretaria: {mundo.recebidos.length}
          </Text>
          <View style={styles.linha}>
            <Acao texto="Fechar e abrir o app" aoTocar={() => setAbertura((anterior) => anterior + 1)} />
            <Acao texto="Zerar tudo" aoTocar={comecarDeNovo} />
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

type OpcoesProps<Tipo> = { nome: string; opcoes: Tipo[]; atual: Tipo; aoEscolher: (opcao: Tipo) => void }

function Opcoes<Tipo extends string>({ nome, opcoes, atual, aoEscolher }: OpcoesProps<Tipo>) {
  return (
    <View style={styles.linha}>
      <Text style={styles.nome}>{nome}</Text>
      {opcoes.map((opcao) => (
        <Pressable
          key={opcao}
          accessibilityRole="radio"
          accessibilityLabel={`${nome}: ${opcao}`}
          accessibilityState={{ checked: opcao === atual }}
          onPress={() => aoEscolher(opcao)}
          style={[styles.opcao, opcao === atual && styles.escolhida]}
        >
          <Text style={[styles.textoOpcao, opcao === atual && styles.textoEscolhida]}>{opcao}</Text>
        </Pressable>
      ))}
    </View>
  )
}

function Acao({ texto, aoTocar }: { texto: string; aoTocar: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={aoTocar} style={styles.acao}>
      <Text style={styles.textoOpcao}>{texto}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#E9EFEC' },
  app: { flex: 1 },
  painel: { backgroundColor: '#1D2B3A', padding: 12, gap: 8 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  nome: { width: 60, color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  opcao: { flexGrow: 1, minHeight: 44, borderRadius: 6, borderWidth: 1, borderColor: '#7F93A8', paddingHorizontal: 6, justifyContent: 'center', alignItems: 'center' },
  escolhida: { backgroundColor: '#FFD84D', borderColor: '#FFD84D' },
  textoOpcao: { color: '#FFFFFF', fontSize: 14 },
  textoEscolhida: { color: '#1C1C1C', fontWeight: '700' },
  recebidos: { color: '#FFFFFF', fontSize: 14 },
  acao: { flex: 1, minHeight: 44, borderRadius: 6, backgroundColor: '#3A4F66', justifyContent: 'center', alignItems: 'center' },
})
