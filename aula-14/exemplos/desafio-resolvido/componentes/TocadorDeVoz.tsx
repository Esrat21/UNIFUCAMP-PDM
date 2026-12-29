import { StyleSheet, Text, View } from 'react-native'
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from 'expo-audio'
import { Botao } from './Botao'
import { relogio } from '../dados/voz'
import { cores } from '../estilos/cores'

export function TocadorDeVoz({ uri }: { uri: string }) {
  // O hook solta o tocador quando esta parte da tela some.
  const tocador = useAudioPlayer(uri)
  const { playing, currentTime, duration } = useAudioPlayerStatus(tocador)
  const andamento = duration > 0 ? currentTime / duration : 0

  async function tocarOuPausar() {
    if (playing) return tocador.pause()
    // Vale também para quem só ouve e nunca gravou: a música de outro app para.
    await setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'doNotMix' })
    // No fim da gravação, tocar de novo exige voltar ao começo.
    if (duration > 0 && currentTime >= duration - 0.1) await tocador.seekTo(0)
    tocador.play()
  }

  return (
    <View style={styles.tocador}>
      <Botao texto={playing ? 'Pausar recado' : 'Ouvir recado'} aoTocar={tocarOuPausar} />
      <View style={styles.trilho}>
        <View style={[styles.andamento, { width: `${Math.round(andamento * 100)}%` }]} />
      </View>
      <Text style={styles.tempo}>{relogio(currentTime)} de {relogio(duration)}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  tocador: { backgroundColor: cores.papel, borderRadius: 8, padding: 16, gap: 10 },
  trilho: { height: 6, borderRadius: 3, backgroundColor: cores.lido },
  andamento: { height: 6, borderRadius: 3, backgroundColor: cores.verde },
  tempo: { color: cores.texto, fontSize: 14 },
})
