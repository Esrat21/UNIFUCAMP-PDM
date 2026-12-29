import { useEffect, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { useVideoPlayer, VideoView } from 'expo-video'
import { Botao } from '../componentes/Botao'
import { Tela } from '../componentes/Tela'
import { legendaEm } from '../dados/legendas'
import { cores } from '../estilos/cores'

export default function Ajuda() {
  const [segundo, setSegundo] = useState(0)
  const [comLegenda, setComLegenda] = useState(true)
  // O vídeo não começa sozinho: quem decide gastar bateria e fazer barulho é a pessoa.
  const tocador = useVideoPlayer(require('../assets/como-usar.mp4'), (t) => {
    t.timeUpdateEventInterval = 0.25
  })

  useEffect(() => {
    const inscricao = tocador.addListener('timeUpdate', ({ currentTime }) => setSegundo(currentTime))
    return () => inscricao.remove()
  }, [tocador])

  return (
    <Tela>
      <Text style={styles.texto}>Como usar o mural em 12 segundos.</Text>
      <VideoView player={tocador} nativeControls contentFit="contain" style={styles.video} />
      {comLegenda && (
        <View style={styles.legenda}>
          <Text style={styles.textoLegenda}>{legendaEm(segundo)}</Text>
        </View>
      )}
      <Botao discreto texto={comLegenda ? 'Esconder legenda' : 'Mostrar legenda'} aoTocar={() => setComLegenda(!comLegenda)} />
    </Tela>
  )
}

const styles = StyleSheet.create({
  texto: { color: cores.texto, fontSize: 16 },
  video: { width: '100%', aspectRatio: 16 / 9, borderRadius: 8, backgroundColor: '#000000' },
  legenda: { minHeight: 64, justifyContent: 'center', backgroundColor: cores.titulo, borderRadius: 8, padding: 14 },
  textoLegenda: { color: '#FFFFFF', fontSize: 18, lineHeight: 24, textAlign: 'center' },
})
