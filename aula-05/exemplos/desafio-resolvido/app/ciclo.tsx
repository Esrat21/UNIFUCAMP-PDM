import { FlatList, StyleSheet, Text, View } from 'react-native'
import { resumir, usePassagens } from '../dados/CicloContexto'
import { cores } from '../estilos/cores'

const NOMES: Record<string, string> = {
  active: 'Na frente, em uso',
  inactive: 'Em transição (só no iOS)',
  background: 'Fora da tela',
}

export default function Ciclo() {
  const passagens = usePassagens()
  const { saidas, segundos } = resumir(passagens)
  return (
    <FlatList
      data={passagens}
      keyExtractor={(p) => String(p.id)}
      contentContainerStyle={styles.conteudo}
      ListHeaderComponent={
        <View style={styles.resumo}>
          <Text style={styles.numero}>{saidas === 1 ? '1 saída' : `${saidas} saídas`}</Text>
          {segundos !== null && <Text style={styles.texto}>Última ausência: {segundos} s</Text>}
        </View>
      }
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
  resumo: { gap: 4 },
  numero: { color: cores.titulo, fontSize: 24, fontWeight: '700' },
  linha: { flexDirection: 'row', gap: 16, backgroundColor: cores.papel, borderRadius: 8, padding: 16 },
  hora: { color: cores.verde, fontSize: 16, fontWeight: '700' },
  texto: { color: cores.texto, fontSize: 16 },
})
