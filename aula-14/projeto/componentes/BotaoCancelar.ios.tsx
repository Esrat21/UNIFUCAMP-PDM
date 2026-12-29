import { Pressable, StyleSheet, Text } from 'react-native'
import { useRouter } from 'expo-router'

// No iOS a tela de escrever sobe por cima da lista e precisa de um jeito visível de sair.
export function BotaoCancelar() {
  const router = useRouter()
  return (
    <Pressable accessibilityRole="button" hitSlop={12} onPress={() => router.back()}>
      <Text style={styles.texto}>Cancelar</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({ texto: { color: '#FFFFFF', fontSize: 17 } })
