import { useEffect, useState } from 'react'
import { StyleSheet } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { lerSessao, Sessao } from './dados/sessao'
import { cores } from './estilos/cores'
import { Entrar } from './telas/Entrar'
import { Recados } from './telas/Recados'

export default function App() {
  const [sessao, setSessao] = useState<Sessao | null>(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    lerSessao().then(setSessao).finally(() => setCarregando(false))
  }, [])

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.tela}>
        {!carregando && sessao === null && <Entrar aoEntrar={setSessao} />}
        {!carregando && sessao !== null && <Recados sessao={sessao} aoSair={() => setSessao(null)} />}
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
})
