import { StyleSheet, Text, TextInput, View } from 'react-native'
import { cores } from '../estilos/cores'

// Um campo de texto com nome e, quando houver, a mensagem de erro.
type CampoProps = {
  nome: string
  valor: string
  aoMudar: (texto: string) => void
  erro?: string
  varias?: boolean
}

export function Campo({ nome, valor, aoMudar, erro, varias }: CampoProps) {
  return (
    <View style={styles.campo}>
      <Text style={styles.nome}>{nome}</Text>
      <TextInput
        accessibilityLabel={nome}
        value={valor}
        onChangeText={aoMudar}
        multiline={varias}
        autoCapitalize="sentences"
        returnKeyType={varias ? 'default' : 'done'}
        style={[styles.entrada, varias && styles.alta, erro !== undefined && styles.comErro]}
      />
      {erro !== undefined && <Text style={styles.erro}>{erro}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  campo: { gap: 6 },
  nome: { color: cores.titulo, fontSize: 16, fontWeight: '700' },
  entrada: {
    backgroundColor: cores.papel,
    borderColor: cores.borda,
    borderWidth: 1,
    borderRadius: 8,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: cores.titulo,
    fontSize: 16,
  },
  alta: { minHeight: 96, textAlignVertical: 'top' },
  comErro: { borderColor: cores.erro, borderWidth: 2 },
  erro: { color: cores.erro, fontSize: 14 },
})
