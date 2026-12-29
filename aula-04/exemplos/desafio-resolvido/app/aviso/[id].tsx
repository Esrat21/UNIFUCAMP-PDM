import { ScrollView, StyleSheet, Text } from 'react-native'
import { Stack, useLocalSearchParams, useRouter } from 'expo-router'
import { Botao } from '../../componentes/Botao'
import { useAvisos } from '../../dados/AvisosContexto'
import { cores } from '../../estilos/cores'

export default function Detalhe() {
  // O nome entre colchetes no arquivo vira o nome do parâmetro.
  const { id } = useLocalSearchParams<{ id: string }>()
  const { avisos, alternarLido, apagar } = useAvisos()
  const router = useRouter()
  const aviso = avisos.find((a) => a.id === id)

  // Volta antes de apagar. Na ordem contrária, a pessoa veria "não existe mais" por um instante.
  function apagarEVoltar() {
    router.back()
    apagar(id)
  }

  if (aviso === undefined) {
    return (
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.mensagem}>Este aviso não existe mais.</Text>
        <Botao texto="Voltar para a lista" aoTocar={() => router.back()} />
      </ScrollView>
    )
  }

  return (
    <ScrollView contentContainerStyle={styles.conteudo}>
      {/* O título do aviso aparece no cabeçalho desta tela. */}
      <Stack.Screen options={{ title: aviso.titulo }} />
      <Text style={styles.situacao}>{aviso.lido ? 'Lido' : 'Novo'}</Text>
      <Text accessibilityRole="header" style={styles.titulo}>{aviso.titulo}</Text>
      <Text style={styles.local}>{aviso.local}</Text>
      <Text style={styles.mensagem}>{aviso.mensagem}</Text>
      <Botao texto={aviso.lido ? 'Marcar como não lido' : 'Marcar como lido'} aoTocar={() => alternarLido(aviso.id)} />
      <Botao texto="Apagar aviso" discreto aoTocar={apagarEVoltar} />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  conteudo: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: 24, gap: 12 },
  situacao: { color: cores.texto, fontSize: 14 },
  titulo: { color: cores.titulo, fontSize: 28, fontWeight: '700' },
  local: { color: cores.verde, fontSize: 18, fontWeight: '700' },
  mensagem: { color: cores.texto, fontSize: 18, lineHeight: 26 },
})
