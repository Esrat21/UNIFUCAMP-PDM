import { Pressable, StyleSheet, Text } from 'react-native'
import { Aviso, Situacao } from '../dados/tipos'
import { cores } from '../estilos/cores'
import { sombra } from '../estilos/sombra'

const NO_SERVIDOR: Record<Situacao, string> = {
  enviado: '',
  criar: 'Será enviado quando houver conexão',
  apagar: '',
  recusado: 'O servidor recusou este aviso',
}

type AvisoCardProps = { aviso: Aviso; aoTocar: () => void }

// Na lista, o cartão inteiro é o botão que abre o aviso.
export function AvisoCard({ aviso, aoTocar }: AvisoCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Abrir ${aviso.titulo}`}
      onPress={aoTocar}
      style={({ pressed }) => [styles.cartao, aviso.lido && styles.lido, pressed && styles.pressionado]}
    >
      <Text style={styles.situacao}>{aviso.lido ? 'Lido' : 'Novo'} · {aviso.categoria}</Text>
      <Text style={styles.titulo}>{aviso.titulo}</Text>
      <Text style={styles.local}>{aviso.local}</Text>
      {aviso.voz !== null && <Text style={styles.situacao}>Com recado de voz</Text>}
      {NO_SERVIDOR[aviso.situacao] !== '' && <Text style={styles.situacao}>{NO_SERVIDOR[aviso.situacao]}</Text>}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  cartao: { backgroundColor: cores.papel, borderRadius: 8, padding: 20, gap: 6, ...sombra },
  lido: { backgroundColor: cores.lido },
  pressionado: { opacity: 0.6 },
  situacao: { color: cores.texto, fontSize: 14 },
  titulo: { color: cores.titulo, fontSize: 20, fontWeight: '700' },
  local: { color: cores.verde, fontSize: 16, fontWeight: '700' },
})
