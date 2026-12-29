import { Pressable, StyleSheet, Text } from 'react-native'
import { cores } from '../estilos/cores'

type BotaoProps = { texto: string; aoTocar: () => void; discreto?: boolean; desligado?: boolean }

export function Botao({ texto, aoTocar, discreto, desligado }: BotaoProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={desligado}
      onPress={aoTocar}
      style={({ pressed }) => [styles.botao, discreto && styles.discreto, (pressed || desligado) && styles.apagado]}
    >
      <Text style={[styles.texto, discreto && styles.textoDiscreto]}>{texto}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  botao: { backgroundColor: cores.verde, borderRadius: 8, minHeight: 48, paddingHorizontal: 16, justifyContent: 'center', alignItems: 'center' },
  discreto: { backgroundColor: cores.papel, borderWidth: 1, borderColor: cores.verde },
  apagado: { opacity: 0.6 },
  texto: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  textoDiscreto: { color: cores.verde },
})
