import { Alert, StyleSheet, Text } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Botao } from '../../componentes/Botao'
import { Tela } from '../../componentes/Tela'
import { useAviso, useAvisos } from '../../dados/AvisosContexto'
import { cores } from '../../estilos/cores'

export default function Detalhe() {
  // O nome entre colchetes no arquivo vira o nome do parâmetro.
  const { id } = useLocalSearchParams<{ id: string }>()
  const { mudarLido, apagar } = useAvisos()
  const router = useRouter()
  const aviso = useAviso(id)

  if (aviso === undefined) return null // o banco responde em um instante

  if (aviso === null) {
    return (
      <Tela>
        <Text style={styles.mensagem}>Este aviso não existe mais.</Text>
        <Botao texto="Voltar para a lista" aoTocar={() => router.back()} />
      </Tela>
    )
  }

  function confirmarApagar() {
    Alert.alert('Apagar este aviso?', 'Ele sai deste aparelho e não volta.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Apagar', style: 'destructive', onPress: () => { router.back(); apagar(id) } },
    ])
  }

  return (
    <Tela>
      <Text style={styles.situacao}>{aviso.lido ? 'Lido' : 'Novo'} · {aviso.categoria}</Text>
      <Text accessibilityRole="header" style={styles.titulo}>{aviso.titulo}</Text>
      <Text style={styles.local}>{aviso.local}</Text>
      <Text style={styles.mensagem}>{aviso.mensagem}</Text>
      <Botao texto={aviso.lido ? 'Marcar como não lido' : 'Marcar como lido'} aoTocar={() => mudarLido(id, !aviso.lido)} />
      <Botao discreto texto="Apagar aviso" aoTocar={confirmarApagar} />
    </Tela>
  )
}

const styles = StyleSheet.create({
  situacao: { color: cores.texto, fontSize: 14 },
  titulo: { color: cores.titulo, fontSize: 28, fontWeight: '700' },
  local: { color: cores.verde, fontSize: 18, fontWeight: '700' },
  mensagem: { color: cores.texto, fontSize: 18, lineHeight: 26 },
})
