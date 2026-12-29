import { StyleSheet, Text } from 'react-native'
import { useVideoPlayer, VideoView } from 'expo-video'
import { Tela } from '../componentes/Tela'
import { cores } from '../estilos/cores'

export default function Ajuda() {
  // O vídeo não começa sozinho: quem decide gastar bateria e fazer barulho é a pessoa.
  const tocador = useVideoPlayer(require('../assets/como-usar.mp4'))

  return (
    <Tela>
      <Text style={styles.texto}>Como usar o mural em 12 segundos.</Text>
      <VideoView player={tocador} nativeControls contentFit="contain" style={styles.video} />
    </Tela>
  )
}

const styles = StyleSheet.create({
  texto: { color: cores.texto, fontSize: 16 },
  video: { width: '100%', aspectRatio: 16 / 9, borderRadius: 8, backgroundColor: '#000000' },
})
