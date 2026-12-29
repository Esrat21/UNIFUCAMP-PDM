import { useEffect, useState } from 'react'
import { Linking, StyleSheet, Text, View } from 'react-native'
import {
  AudioModule, RecordingPresets, setAudioModeAsync, useAudioRecorder, useAudioRecorderState,
} from 'expo-audio'
import { Botao } from './Botao'
import { TocadorDeVoz } from './TocadorDeVoz'
import { relogio } from '../dados/voz'
import { cores } from '../estilos/cores'

const LIMITE = 60 // segundos: um recado, não uma aula

type CampoVozProps = { uri: string | null; aoMudar: (uri: string | null) => void; aoGravar: (gravando: boolean) => void }

export function CampoVoz({ uri, aoMudar, aoGravar }: CampoVozProps) {
  const gravador = useAudioRecorder(RecordingPresets.HIGH_QUALITY)
  const { isRecording, durationMillis } = useAudioRecorderState(gravador)
  const [recado, setRecado] = useState<{ texto: string; ajustes: boolean } | null>(null)
  const segundos = durationMillis / 1000

  // Quem publica precisa saber: enquanto grava, o recado ainda não existe.
  useEffect(() => aoGravar(isRecording), [isRecording])

  async function comecar() {
    setRecado(null)
    const permissao = await AudioModule.requestRecordingPermissionsAsync()
    if (!permissao.granted) {
      setRecado({ texto: 'Sem acesso ao microfone. O aviso pode ir só com o texto.', ajustes: !permissao.canAskAgain })
      return
    }
    try {
      // doNotMix: a música que estiver tocando para. No iPhone, gravar precisa ser liberado aqui.
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true, interruptionMode: 'doNotMix' })
      await gravador.prepareToRecordAsync()
      gravador.record()
    } catch {
      setRecado({ texto: 'Não consegui gravar. Outro app pode estar usando o microfone.', ajustes: false })
    }
  }

  async function parar() {
    await gravador.stop()
    // Terminou de gravar: o app volta ao modo de só tocar.
    await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true, interruptionMode: 'doNotMix' })
    aoMudar(gravador.uri)
  }

  useEffect(() => {
    if (isRecording && segundos >= LIMITE) parar()
  }, [isRecording, segundos])

  return (
    <View style={styles.campo}>
      <Text style={styles.nome}>Recado de voz (opcional)</Text>
      {isRecording && <Text accessibilityLiveRegion="polite" style={styles.gravando}>Gravando {relogio(segundos)} de {relogio(LIMITE)}</Text>}
      {isRecording && <Botao texto="Parar gravação" aoTocar={parar} />}
      {!isRecording && uri === null && <Botao discreto texto="Gravar recado" aoTocar={comecar} />}
      {!isRecording && uri !== null && (
        <>
          <TocadorDeVoz uri={uri} />
          <Botao discreto texto="Remover recado" aoTocar={() => aoMudar(null)} />
          <Text style={styles.recado}>Escreva o recado também na mensagem, para quem não pode ouvir.</Text>
        </>
      )}
      {recado !== null && <Text style={styles.recado}>{recado.texto}</Text>}
      {recado?.ajustes && <Botao discreto texto="Abrir os ajustes do app" aoTocar={() => Linking.openSettings()} />}
    </View>
  )
}

const styles = StyleSheet.create({
  campo: { gap: 8 },
  nome: { color: cores.titulo, fontSize: 16, fontWeight: '700' },
  gravando: { color: cores.erro, fontSize: 18, fontWeight: '700' },
  recado: { color: cores.texto, fontSize: 16, lineHeight: 22 },
})
