import { useState } from 'react'
import { Alert, Share, StyleSheet, Text, View } from 'react-native'
import { Botao } from '../componentes/Botao'
import { Tela } from '../componentes/Tela'
import { useAvisos, useResumo } from '../dados/AvisosContexto'
import { cores } from '../estilos/cores'

export default function MeusDados() {
  const { apagarMeusDados, copiarMeusDados } = useAvisos()
  const resumo = useResumo()
  const [apagou, setApagou] = useState(false)

  if (resumo === null) return null

  // Uma linha para cada tipo de dado: o que é, quanto tem, onde fica e por que o app guarda.
  const linhas = [
    { nome: 'Avisos que você escreveu', total: resumo.escritos, porque: 'Aparecem para todos. Ficam neste aparelho e no servidor por 30 dias.' },
    { nome: 'Fotos', total: resumo.fotos, porque: 'Mostram o que o aviso descreve. Ficam só neste aparelho.' },
    { nome: 'Recados de voz', total: resumo.vozes, porque: 'Acompanham o aviso. Ficam só neste aparelho.' },
    { nome: 'Avisos marcados como lidos', total: resumo.lidos, porque: 'Separam o novo do antigo. Ficam só neste aparelho.' },
  ]

  function confirmar() {
    Alert.alert('Apagar seus dados?', 'Seus avisos, fotos, recados e marcas de lido serão apagados. Não dá para desfazer.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Apagar tudo', style: 'destructive', onPress: () => apagarMeusDados().then(() => setApagou(true)) },
    ])
  }

  // A pessoa escolhe para onde vai: salvar nas notas, mandar para si ou desistir.
  async function levar() {
    await Share.share({ message: await copiarMeusDados() })
  }

  return (
    <Tela>
      <Text style={styles.texto}>O que este app guarda sobre você:</Text>
      {linhas.map((linha) => (
        <View key={linha.nome} style={styles.linha}>
          <Text style={styles.nome}>{linha.nome}: {linha.total}</Text>
          <Text style={styles.texto}>{linha.porque}</Text>
        </View>
      ))}
      {apagou && (
        <Text accessibilityLiveRegion="polite" style={styles.nome}>
          {resumo.naFila > 0 ? 'Apagado deste aparelho. O servidor apaga quando houver conexão.' : 'Apagado deste aparelho e do servidor.'}
        </Text>
      )}
      <Botao discreto texto="Levar uma cópia" aoTocar={levar} />
      <Botao texto="Apagar meus dados" aoTocar={confirmar} />
    </Tela>
  )
}

const styles = StyleSheet.create({
  linha: { backgroundColor: cores.papel, borderRadius: 8, padding: 16, gap: 4 },
  nome: { color: cores.titulo, fontSize: 16, fontWeight: '700' },
  texto: { color: cores.texto, fontSize: 16, lineHeight: 22 },
})
