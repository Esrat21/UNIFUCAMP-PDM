import { useState } from 'react'
import { ScrollView, StyleSheet, Text } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Botao } from '../../componentes/Botao'
import { AVISOS_INICIAIS } from '../../dados/iniciais'
import { cores } from '../../estilos/cores'

export default function Detalhe() {
  // O nome entre colchetes no arquivo vira o nome do parâmetro.
  const { id } = useLocalSearchParams<{ id: string }>()
  const router = useRouter()
  // Provisório: esta tela procura na lista inicial e tem o próprio lido. O passo 4 conserta.
  const aviso = AVISOS_INICIAIS.find((a) => a.id === id)
  const [lido, setLido] = useState(false)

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
      <Text style={styles.situacao}>{lido ? 'Lido' : 'Novo'}</Text>
      <Text accessibilityRole="header" style={styles.titulo}>{aviso.titulo}</Text>
      <Text style={styles.local}>{aviso.local}</Text>
      <Text style={styles.mensagem}>{aviso.mensagem}</Text>
      <Botao texto={lido ? 'Marcar como não lido' : 'Marcar como lido'} aoTocar={() => setLido(!lido)} />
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
