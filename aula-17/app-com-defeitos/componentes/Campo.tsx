import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { cores } from '../estilos/cores'

// Um campo de texto com nome e, quando houver, a mensagem de erro.
type CampoProps = {
  nome: string
  valor: string
  aoMudar: (texto: string) => void
  erro?: string
  varias?: boolean
  aoLimpar?: () => void
}

export function Campo({ nome, valor, aoMudar, erro, varias, aoLimpar }: CampoProps) {
  return (
    <View style={styles.campo}>
      <Text style={styles.nome}>{nome}</Text>
      <View>
        <TextInput
          accessibilityLabel={nome}
          value={valor}
          onChangeText={aoMudar}
          multiline={varias}
          autoCapitalize="sentences"
          returnKeyType={varias ? 'default' : 'done'}
          style={[styles.entrada, varias && styles.alta, aoLimpar && styles.comLimpar, erro !== undefined && styles.comErro]}
        />
        {aoLimpar && valor !== '' && (
          <Pressable onPress={aoLimpar} style={styles.limpar}>
            <Text style={styles.xis}>×</Text>
          </Pressable>
        )}
      </View>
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
  comLimpar: { paddingRight: 48 },
  limpar: { position: 'absolute', right: 0, top: 0, width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  xis: { color: cores.texto, fontSize: 24 },
  alta: { minHeight: 96, textAlignVertical: 'top' },
  comErro: { borderColor: cores.erro, borderWidth: 2 },
  erro: { color: cores.erro, fontSize: 14 },
})
