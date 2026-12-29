import { StyleSheet, Text, View } from 'react-native'
import { Tela } from '../componentes/Tela'
import { useResumo } from '../dados/AvisosContexto'
import { cores } from '../estilos/cores'

export default function MeusDados() {
  const resumo = useResumo()

  if (resumo === null) return null

  // Uma linha para cada tipo de dado: o que é, quanto tem, onde fica e por que o app guarda.
  const linhas = [
    { nome: 'Avisos que você escreveu', total: resumo.escritos, porque: 'Aparecem para todos. Ficam neste aparelho e no servidor.' },
    { nome: 'Fotos', total: resumo.fotos, porque: 'Mostram o que o aviso descreve. Ficam só neste aparelho.' },
    { nome: 'Recados de voz', total: resumo.vozes, porque: 'Acompanham o aviso. Ficam só neste aparelho.' },
    { nome: 'Avisos marcados como lidos', total: resumo.lidos, porque: 'Separam o novo do antigo. Ficam só neste aparelho.' },
  ]

  return (
    <Tela>
      <Text style={styles.texto}>O que este app guarda sobre você:</Text>
      {linhas.map((linha) => (
        <View key={linha.nome} style={styles.linha}>
          <Text style={styles.nome}>{linha.nome}: {linha.total}</Text>
          <Text style={styles.texto}>{linha.porque}</Text>
        </View>
      ))}
    </Tela>
  )
}

const styles = StyleSheet.create({
  linha: { backgroundColor: cores.papel, borderRadius: 8, padding: 16, gap: 4 },
  nome: { color: cores.titulo, fontSize: 16, fontWeight: '700' },
  texto: { color: cores.texto, fontSize: 16, lineHeight: 22 },
})
