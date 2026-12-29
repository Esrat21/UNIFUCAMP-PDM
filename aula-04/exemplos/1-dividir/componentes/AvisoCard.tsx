import { StyleSheet, Text, View } from 'react-native'
import { Aviso } from '../dados/tipos'
import { cores } from '../estilos/cores'
import { Botao } from './Botao'

type AvisoCardProps = { aviso: Aviso; aoTocar: () => void }

export function AvisoCard({ aviso, aoTocar }: AvisoCardProps) {
  return (
    <View style={[styles.cartao, aviso.lido && styles.lido]}>
      <Text style={styles.situacao}>{aviso.lido ? 'Lido' : 'Novo'}</Text>
      <Text accessibilityRole="header" style={styles.titulo}>{aviso.titulo}</Text>
      <Text style={styles.local}>{aviso.local}</Text>
      <Text style={styles.mensagem}>{aviso.mensagem}</Text>
      <Botao texto={aviso.lido ? 'Marcar como não lido' : 'Marcar como lido'} aoTocar={aoTocar} />
    </View>
  )
}

const styles = StyleSheet.create({
  cartao: { backgroundColor: cores.papel, borderRadius: 8, padding: 20, gap: 10 },
  lido: { backgroundColor: cores.lido },
  situacao: { color: cores.texto, fontSize: 14 },
  titulo: { color: cores.titulo, fontSize: 22, fontWeight: '700' },
  local: { color: cores.verde, fontSize: 16, fontWeight: '700' },
  mensagem: { color: cores.texto, fontSize: 16, lineHeight: 23 },
})
