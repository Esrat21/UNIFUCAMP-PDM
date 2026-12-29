import { useState } from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import { AvisoCard } from './componentes/AvisoCard'
import { Botao } from './componentes/Botao'
import { Campo } from './componentes/Campo'
import { Formulario } from './componentes/Formulario'
import { AVISOS_INICIAIS } from './dados/iniciais'
import { Aviso, Rascunho } from './dados/tipos'
import { cores } from './estilos/cores'

export default function App() {
  // A lista mora aqui porque o formulário, a busca e os cartões usam a mesma informação.
  const [avisos, setAvisos] = useState(AVISOS_INICIAIS)
  const [busca, setBusca] = useState('')
  const [escrevendo, setEscrevendo] = useState(false)

  // Estes valores são calculados a cada desenho da tela. Não precisam de useState.
  const procurado = busca.trim().toLowerCase()
  const visiveis = avisos.filter((a) => `${a.titulo} ${a.local} ${a.mensagem}`.toLowerCase().includes(procurado))
  const novos = avisos.filter((a) => !a.lido).length

  function alternarLido(id: string) {
    setAvisos((atuais) => atuais.map((a) => (a.id === id ? { ...a, lido: !a.lido } : a)))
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
  tela: { flex: 1, backgroundColor: cores.fundo },
  conteudo: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: 24, gap: 12 },
  cabecalho: { gap: 12 },
  titulo: { color: cores.titulo, fontSize: 32, fontWeight: '700' },
  subtitulo: { color: cores.texto, fontSize: 16 },
  mensagem: { color: cores.texto, fontSize: 16 },
})
