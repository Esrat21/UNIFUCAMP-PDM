import { useEffect, useState } from 'react'
import { AppState, FlatList, StyleSheet, Text, View } from 'react-native'
import { cores } from '../estilos/cores'

type Passagem = { id: number; estado: string; hora: string }

const NOMES: Record<string, string> = {
  active: 'Na frente, em uso',
  inactive: 'Em transição (só no iOS)',
  background: 'Fora da tela',
}

export default function Ciclo() {
  const [passagens, setPassagens] = useState<Passagem[]>([])

  useEffect(() => {
    function anotar(estado: string) {
      const hora = new Date().toLocaleTimeString('pt-BR')
      setPassagens((antes) => [{ id: antes.length + 1, estado, hora }, ...antes])
    }

    anotar('active')
    const inscricao = AppState.addEventListener('change', anotar)
    // Quem se inscreve também cancela: sem isto, cada montagem deixaria um ouvinte a mais.
    return () => inscricao.remove()
  }, [])

  return (
    <FlatList
      data={passagens}
      keyExtractor={(p) => String(p.id)}
      contentContainerStyle={styles.conteudo}
      ListHeaderComponent={<Text style={styles.texto}>Saia do app, volte e veja o que ele anotou.</Text>}
      renderItem={({ item }) => (
        <View style={styles.linha}>
          <Text style={styles.hora}>{item.hora}</Text>
          <Text style={styles.texto}>{NOMES[item.estado] ?? item.estado}</Text>
        </View>
      )}
    />
  )
}

const styles = StyleSheet.create({
  conteudo: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: 24, gap: 12 },
  linha: { flexDirection: 'row', gap: 16, backgroundColor: cores.papel, borderRadius: 8, padding: 16 },
  hora: { color: cores.verde, fontSize: 16, fontWeight: '700' },
  texto: { color: cores.texto, fontSize: 16 },
})
