import { StyleSheet, Text, View } from 'react-native'
import { useAvisos } from '../dados/AvisosContexto'
import { cores } from '../estilos/cores'

// Diz de quando são os avisos que estão na tela.
export function FaixaDeRede() {
  const { sinal } = useAvisos()
  const texto =
    sinal.tipo === 'atualizando' ? 'Atualizando...'
    : sinal.tipo === 'em dia' ? `Atualizado às ${sinal.hora}`
    : `${sinal.motivo} Mostrando o que está guardado neste aparelho.`
  return (
    <View accessibilityLiveRegion="polite" style={[styles.faixa, sinal.tipo === 'sem atualizar' && styles.alerta]}>
      <Text style={styles.texto}>{texto}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  faixa: { borderRadius: 8, paddingVertical: 4 },
  alerta: { backgroundColor: '#FCEFC7', paddingHorizontal: 14, paddingVertical: 10 },
  texto: { color: cores.titulo, fontSize: 14, lineHeight: 20 },
})
