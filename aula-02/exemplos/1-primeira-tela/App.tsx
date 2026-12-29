import { StyleSheet, Text, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

// Passo 1: mude a frase dentro de Text, salve e observe a tela.
export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.tela}>
        <View style={styles.conteudo}>
          <Text>Primeira tela da turma de PDM</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  tela: { flex: 1 },
  conteudo: { padding: 24 },
})
