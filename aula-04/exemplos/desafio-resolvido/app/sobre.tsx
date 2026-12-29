import { ScrollView, StyleSheet, Text } from 'react-native'
import { useAvisos } from '../dados/AvisosContexto'
import { cores } from '../estilos/cores'

export default function Sobre() {
  const { avisos } = useAvisos()
  const lidos = avisos.filter((a) => a.lido).length

  return (
    <ScrollView contentContainerStyle={styles.conteudo}>
      <Text accessibilityRole="header" style={styles.titulo}>Avisos do Campus</Text>
      <Text style={styles.texto}>Feito pela dupla na aula de PDM.</Text>
      <Text style={styles.texto}>{`Avisos lidos: ${lidos} de ${avisos.length}`}</Text>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  conteudo: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: 24, gap: 12 },
  titulo: { color: cores.titulo, fontSize: 28, fontWeight: '700' },
  texto: { color: cores.texto, fontSize: 18, lineHeight: 26 },
})
