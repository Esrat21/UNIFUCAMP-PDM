import { ReactNode } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native'
import { useHeaderHeight } from 'expo-router/react-navigation'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

// Tela com rolagem que não deixa o teclado nem a barra de gestos cobrir o conteúdo.
export function Tela({ children }: { children: ReactNode }) {
  const cabecalho = useHeaderHeight()
  const { bottom } = useSafeAreaInsets()
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={cabecalho}
      style={styles.tudo}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
        contentContainerStyle={[styles.conteudo, { paddingBottom: 24 + bottom }]}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  tudo: { flex: 1 },
  conteudo: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: 24, gap: 16 },
})
