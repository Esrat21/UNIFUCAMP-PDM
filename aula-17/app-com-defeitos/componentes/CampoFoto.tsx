import { useState } from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'
import { Botao } from './Botao'
import { escolherFoto, Escolhida, tirarFoto } from '../dados/fotos'
import { cores } from '../estilos/cores'

type CampoFotoProps = { uri: string | null; aoMudar: (uri: string | null) => void }

export function CampoFoto({ uri, aoMudar }: CampoFotoProps) {
  const [erro, setErro] = useState(false)

  async function pegar(origem: () => Promise<Escolhida>) {
    setErro(false)
    try {
      const resposta = await origem()
      if (resposta.tipo === 'pronta') aoMudar(resposta.uri)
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
