import { StyleSheet, Text, View } from 'react-native'
import { useAvisos, useNaFila } from '../dados/AvisosContexto'
import { cores } from '../estilos/cores'
import { Botao } from './Botao'

// Diz de quando são os avisos que estão na tela.
export function FaixaDeRede() {
  const { sinal, atualizar } = useAvisos()
  const naFila = useNaFila()
  const texto =
    sinal.tipo === 'atualizando' ? 'Atualizando...'
    : sinal.tipo === 'em dia' ? `Atualizado às ${sinal.hora}`
    : `${sinal.motivo} Mostrando o que está guardado neste aparelho.`
  return (
    <View accessibilityLiveRegion="polite" style={[styles.faixa, sinal.tipo === 'sem atualizar' && styles.alerta]}>
      <Text style={styles.texto}>{texto}</Text>
      {naFila > 0 && <Text style={styles.texto}>{naFila === 1 ? '1 mudança esperando' : `${naFila} mudanças esperando`} para enviar.</Text>}
      {naFila > 0 && <Botao discreto texto="Tentar agora" desligado={sinal.tipo === 'atualizando'} aoTocar={atualizar} />}
    </View>
  )
}

const styles = StyleSheet.create({
  faixa: { borderRadius: 8, paddingVertical: 4, gap: 8 },
  alerta: { backgroundColor: '#FCEFC7', paddingHorizontal: 14, paddingVertical: 10 },
  texto: { color: cores.titulo, fontSize: 14, lineHeight: 20 },
})
