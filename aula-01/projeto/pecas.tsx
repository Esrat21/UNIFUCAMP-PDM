import { ReactNode } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'

// As peças que o App.tsx usa para montar a tela. Na aula 02 você escreve as suas.

export function Tela({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
      <Text accessibilityRole="header" style={styles.titulo}>{titulo}</Text>
      {children}
    </ScrollView>
  )
}

export function Faixa({ texto, alerta }: { texto: string; alerta?: boolean }) {
  return (
    <View style={[styles.faixa, alerta && styles.faixaAlerta]}>
      <Text style={styles.textoFaixa}>{texto}</Text>
    </View>
  )
}

export function Cartao({ titulo, detalhe }: { titulo: string; detalhe: string }) {
  return (
    <View style={styles.cartao}>
      <Text style={styles.tituloCartao}>{titulo}</Text>
      <Text style={styles.detalhe}>{detalhe}</Text>
    </View>
  )
}

export function Botao({ texto, aoTocar }: { texto: string; aoTocar: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={aoTocar}
      style={({ pressed }) => [styles.botao, pressed && styles.botaoPressionado]}
    >
      <Text style={styles.textoBotao}>{texto}</Text>
    </Pressable>
  )
}

export function Campo({ nome, valor, aoMudar }: { nome: string; valor: string; aoMudar: (texto: string) => void }) {
  return (
    <TextInput
      accessibilityLabel={nome}
      placeholder={nome}
      placeholderTextColor="#5F7772"
      value={valor}
      onChangeText={aoMudar}
      multiline
      style={styles.campo}
    />
  )
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#E9EFEC' },
  conteudo: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: 20, gap: 12 },
  titulo: { color: '#162C2C', fontSize: 30, fontWeight: '700' },
  faixa: { backgroundColor: '#CFE0D7', borderRadius: 8, paddingHorizontal: 14, paddingVertical: 10 },
  faixaAlerta: { backgroundColor: '#FFE9A8' },
  textoFaixa: { color: '#162C2C', fontSize: 16, lineHeight: 22 },
  cartao: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 16, gap: 6 },
  tituloCartao: { color: '#162C2C', fontSize: 20, fontWeight: '700' },
  detalhe: { color: '#146754', fontSize: 16, fontWeight: '700' },
  botao: { backgroundColor: '#146754', borderRadius: 8, minHeight: 48, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 12 },
  botaoPressionado: { opacity: 0.6 },
  textoBotao: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  campo: {
    backgroundColor: '#FFFFFF',
    borderColor: '#6F8A84',
    borderWidth: 1,
    borderRadius: 8,
    minHeight: 88,
    padding: 14,
    color: '#162C2C',
    fontSize: 16,
    textAlignVertical: 'top',
  },
})
