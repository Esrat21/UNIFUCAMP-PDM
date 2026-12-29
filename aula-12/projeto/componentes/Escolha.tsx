import { Pressable, StyleSheet, Text, View } from 'react-native'
import { cores } from '../estilos/cores'

type EscolhaProps<T extends string> = {
  nome: string
  opcoes: readonly T[]
  valor: T
  aoEscolher: (opcao: T) => void
}

// Uma linha de opções em que só uma fica marcada.
export function Escolha<T extends string>({ nome, opcoes, valor, aoEscolher }: EscolhaProps<T>) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={nome} style={styles.grupo}>
      <Text style={styles.nome}>{nome}</Text>
      <View style={styles.linha}>
        {opcoes.map((opcao) => (
          <Pressable
            key={opcao}
            accessibilityRole="radio"
            accessibilityState={{ checked: opcao === valor }}
            onPress={() => aoEscolher(opcao)}
            style={[styles.opcao, opcao === valor && styles.marcada]}
          >
            <Text style={[styles.texto, opcao === valor && styles.textoMarcado]}>{opcao}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  grupo: { gap: 6 },
  nome: { color: cores.titulo, fontSize: 16, fontWeight: '700' },
  linha: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  opcao: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 24, borderWidth: 1, borderColor: cores.borda, backgroundColor: cores.papel },
  marcada: { backgroundColor: cores.verde, borderColor: cores.verde },
  texto: { color: cores.titulo, fontSize: 16 },
  textoMarcado: { color: '#FFFFFF', fontWeight: '700' },
})
