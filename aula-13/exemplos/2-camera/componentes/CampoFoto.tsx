import { useState } from 'react'
import { Image, Linking, StyleSheet, Text, View } from 'react-native'
import { Botao } from './Botao'
import { escolherFoto, Escolhida, tirarFoto } from '../dados/fotos'
import { cores } from '../estilos/cores'

type CampoFotoProps = { uri: string | null; aoMudar: (uri: string | null) => void }

export function CampoFoto({ uri, aoMudar }: CampoFotoProps) {
  const [negada, setNegada] = useState<{ ajustes: boolean } | null>(null)
  const [erro, setErro] = useState(false)

  async function pegar(origem: () => Promise<Escolhida>) {
    setNegada(null)
    setErro(false)
    try {
      const resposta = await origem()
      if (resposta.tipo === 'pronta') aoMudar(resposta.uri)
      if (resposta.tipo === 'negada') setNegada({ ajustes: !resposta.podePerguntarDeNovo })
    } catch {
      setErro(true)
    }
  }

  return (
    <View style={styles.campo}>
      <Text style={styles.nome}>Foto (opcional)</Text>
      {uri !== null && <Image source={{ uri }} accessibilityLabel="Foto escolhida para o aviso" style={styles.foto} />}
      {uri === null ? (
        <>
          <Botao discreto texto="Tirar foto" aoTocar={() => pegar(tirarFoto)} />
          <Botao discreto texto="Escolher da galeria" aoTocar={() => pegar(escolherFoto)} />
        </>
      ) : (
        <Botao discreto texto="Remover foto" aoTocar={() => aoMudar(null)} />
      )}
      {negada !== null && <Text style={styles.recado}>Sem acesso à câmera. Você ainda pode escolher da galeria ou publicar sem foto.</Text>}
      {negada?.ajustes && <Botao discreto texto="Abrir os ajustes do app" aoTocar={() => Linking.openSettings()} />}
      {erro && <Text style={styles.recado}>Não consegui abrir essa foto. Tente outra.</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  campo: { gap: 8 },
  nome: { color: cores.titulo, fontSize: 16, fontWeight: '700' },
  foto: { width: '100%', aspectRatio: 4 / 3, borderRadius: 8, backgroundColor: cores.lido },
  recado: { color: cores.texto, fontSize: 16, lineHeight: 22 },
})
