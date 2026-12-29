import { Cartao, Tela } from './pecas'

type AvisoComIdade = { titulo: string; dias: number }

const AVISOS: AvisoComIdade[] = [
  { titulo: 'Mudança de sala', dias: 0 },
  { titulo: 'Calendário de provas', dias: 30 },
  { titulo: 'Inscrição encerrada', dias: 45 },
]

// Exercício 3: aviso com mais de 30 dias não deve aparecer. O de 30 dias ainda aparece.
function recentes(avisos: AvisoComIdade[]) {
  return avisos // mude esta linha
}

export default function App() {
  return (
    <Tela titulo="Avisos">
      {recentes(AVISOS).map((aviso) => (
        <Cartao key={aviso.titulo} titulo={aviso.titulo} detalhe={`Publicado há ${aviso.dias} dias`} />
      ))}
    </Tela>
  )
}
