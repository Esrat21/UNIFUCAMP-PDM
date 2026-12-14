# Aula 02 | Primeiro app com React Native

**Programação para Dispositivos Móveis · UNIFUCAMP**

Na Aula 1, vimos o que acontece entre o toque na tela e a resposta de um app. Agora vamos construir a parte visível desse caminho. O projeto é o **Avisos do Campus**, um mural acadêmico que mostra uma mudança de sala e permite marcar o aviso como lido.

> No final, o aluno deve conseguir abrir a tela, localizar o aviso, tocar no botão, observar a mudança e explicar por que a interface mudou.

Nesta aula, os dados são escritos no código. O estado fica em memória e volta ao valor inicial quando o app é reiniciado de fato. API, login, banco de dados, notificações e navegação ficam para outros encontros.

## Antes da aula

- Use um computador com Node.js LTS e editor, como VS Code.
- Não transforme a instalação de emulador ou a preparação de iPhone em requisito para toda a turma. Use Snack ou versão web quando o laboratório bloquear instalações, a rede impedir o pareamento ou a configuração do aparelho não estiver pronta.
- Trabalhe com uma meta de duração de **200 minutos**, divididos em quatro blocos de 50 minutos. Se o ambiente já estiver pronto, converta o tempo ganho em prática e revisão de código.

## Bloco 1 | Da instalação ao primeiro texto

### 1. Entenda o papel de cada parte

**Para o quadro.** React organiza a interface em componentes. React Native fornece componentes de interface para Android e iOS. Expo oferece ferramentas para criar, executar e testar o projeto. O servidor local entrega o código em desenvolvimento ao dispositivo.

**Para explicar.** A turma vai escrever TypeScript com JSX, em um arquivo `App.tsx`. Não é uma página HTML dentro do celular. A mesma ideia de tela pode ser visualizada no navegador por React Native Web, mas esse teste não substitui a validação nativa.

### 2. Crie o projeto

No terminal, navegue até a pasta em que deseja guardar os projetos. Confira o ambiente e rode os comandos na ordem abaixo. Use o Node.js LTS compatível com o SDK adotado no laboratório.

```bash
node -v
npm -v

npx create-expo-app@latest avisos-campus --template blank-typescript
cd avisos-campus
npx expo install react-native-safe-area-context
npx expo start --go
```

O modelo `blank-typescript` deixa a turma começar por um único `App.tsx`. Se aparecer uma estrutura com `src/app` e `_layout.tsx`, provavelmente foi escolhido o modelo padrão com Expo Router. Para acompanhar a aula, crie o projeto com o modelo indicado em outra pasta. Guarde o projeto que já existe.

Use o terminal aberto na pasta do projeto, onde estão `App.tsx` e `package.json`. Mantenha o servidor rodando enquanto edita o código. A dependência de área segura protege o conteúdo contra a barra de status e outros espaços reservados do sistema.

### 3. Abra o projeto

- **Android físico:** use um Expo Go compatível com o SDK. Conecte computador e celular à mesma rede e escaneie o QR da sessão pelo Expo Go.
- **Emulador Android já configurado:** no terminal com o Expo aberto, pressione `a`.
- **iPhone:** use somente um aparelho que já esteja preparado para integração com a versão do Expo Go e o SDK escolhidos. Em aparelho físico, a documentação atual exige que a Expo CLI e o Expo Go estejam na mesma conta. Quando necessário, use `npx expo login` no computador e entre com a mesma conta no app.
- **Simulador iOS já configurado:** em um Mac com Xcode e simulador prontos, use `i` no terminal.
- **Navegador local:** mantenha a prática se o celular não abrir. No projeto, instale as dependências web uma vez e depois inicie a visualização.

```bash
npx expo install react-dom react-native-web @expo/metro-runtime
npx expo start --web
```

- **Sem instalação no laboratório:** abra [Expo Snack](https://snack.expo.dev/), selecione a visualização **Web** e use o código no arquivo `App.tsx`. Se o arquivo inicial for `App.js`, renomeie-o para `App.tsx` antes de colar o código com tipos. Adicione `react-native-safe-area-context` nas dependências do Snack se ele pedir. Esse caminho serve para experimentar a interface, não para comprovar comportamento nativo.

**Se não abrir em até dez minutos.** Verifique se o servidor está ativo, se computador e celular estão na mesma rede, se a porta está acessível e se cliente e SDK são compatíveis. Em rede institucional isolada, tente uma rede autorizada diferente. Se a rede permitir túneis, o comando abaixo é uma alternativa, mas pode carregar mais devagar. Não bloqueie a aula por causa dele.

```bash
npx expo start --go --tunnel
```

### 4. Faça a primeira mudança

Substitua o conteúdo de `App.tsx` por este código. Salve antes de seguir.

```tsx
import { StyleSheet, Text, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.tela}>
        <View style={styles.conteudo}>
          <Text>Primeira tela da turma de PDM</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  tela: { flex: 1 },
  conteudo: { padding: 24 },
})
```

**O que falar.** A função `App` descreve a tela. `View` agrupa elementos, `Text` mostra texto, `SafeAreaProvider` disponibiliza os limites seguros e `SafeAreaView` aplica os recuos. `StyleSheet.create` dá nome aos estilos que vamos usar. Não precisamos decorar essa estrutura na primeira vez.

**Checkpoint 1.** Troque “Primeira tela da turma de PDM” por “Meu primeiro app”, salve e confira na visualização. Em desenvolvimento, o Fast Refresh normalmente aplica a mudança. Se a frase não variar, confirme que editou e salvou o arquivo certo antes de reiniciar o servidor.

## Bloco 2 | Do esboço ao cartão

### 5. Identifique as partes da tela

| O aluno vê | O código usa | Para quê |
| --- | --- | --- |
| Área útil da tela | `SafeAreaView` | Evitar as regiões ocupadas pelo sistema |
| Título e subtítulo | `Text` | Dar contexto à tela |
| Cartão do aviso | `View` | Agrupar informação relacionada |
| Botão | `Pressable` com `Text` | Receber o toque e indicar a ação |
| Conteúdo que pode crescer | `ScrollView` | Permitir rolar quando faltar espaço |

**Para explicar.** Antes de pensar no botão, olhe para o esboço nos slides. Qual parte é um texto? Qual parte agrupa outros elementos? Qual parte precisa reagir ao toque? Começar por essa separação ajuda a transformar um desenho em componentes.

### 6. Monte a primeira versão visual

No arquivo inicial, mantenha `SafeAreaProvider` e `SafeAreaView`. Acrescente os três textos abaixo dentro de `View`. Use `styles.titulo` no maior deles e mantenha `styles.conteudo` no agrupador.

```tsx
<View style={styles.conteudo}>
  <Text>MURAL ACADÊMICO</Text>
  <Text style={styles.titulo}>Avisos do Campus</Text>
  <Text>Informações da turma em um só lugar.</Text>
</View>
```

Acrescente `titulo` ao objeto de estilos existente.

```tsx
titulo: { color: '#162C2C', fontSize: 32, fontWeight: '700' },
```

**A forma da tela.** Os elementos filhos são organizados em coluna por padrão no React Native. `padding` é o espaço interno de um agrupador. `gap` é o espaço entre seus filhos. `borderRadius` arredonda o contorno do cartão. Experimente o efeito de dobrar `padding` e depois retorne ao valor desejado.

### 7. Dê nome ao cartão e passe dados

Um componente é uma função que descreve um trecho de interface. `AvisoCard` vai receber `titulo`, `local` e `mensagem`. Esses valores de entrada são as **props**. O tipo `AvisoProps` informa que as três devem ser textos.

Antes de colocar o botão, adicione o tipo e esta primeira versão de `AvisoCard` acima de `App`. Ele já funciona com o `View` e o `Text` importados.

```tsx
type AvisoProps = { titulo: string; local: string; mensagem: string }

function AvisoCard({ titulo, local, mensagem }: AvisoProps) {
  return (
    <View>
      <Text>{titulo}</Text>
      <Text>{local}</Text>
      <Text>{mensagem}</Text>
    </View>
  )
}
```

Dentro de `App`, logo após o subtítulo, coloque uma instância do componente.

```tsx
<AvisoCard
  titulo="Mudança de sala"
  local="Hoje, 19h • Sala 204"
  mensagem="A aula de PDM será no segundo andar."
/>
```

**Checkpoint 2.** Mude somente `local` para “Hoje, 19h • Sala 305”. Confira se o local mudou sem mexer no componente. Volte à sala 204 para manter o exemplo comum. Depois, aplique `styles.cartao` e os estilos de texto da versão completa nas seções abaixo.

## Bloco 3 | Do toque ao novo estado

### 8. Separe props e estado

**Para o quadro.** Props entram no componente. O estado representa informação que ele guarda entre renderizações. Cada instância de `AvisoCard` mantém o seu próprio `lido`.

- A sala 204 é uma prop, escrita no componente que exibe o cartão.
- O valor `lido` pertence ao cartão e começa como `false`.
- Ao tocar em “Marcar como lido”, a função alterna o valor para `true`. O React renderiza novamente o que depende desse valor.
- Um novo toque volta a `false`. Isso muda texto, estilo do cartão e rótulo do botão. Nenhuma requisição, notificação ou gravação em banco acontece.

Adicione `import { useState } from 'react'` no início do arquivo. Declare este estado dentro de `AvisoCard`, antes do `return`.

```tsx
const [lido, setLido] = useState(false)
```

### 9. Ligue o botão ao estado

Acrescente `Pressable` aos imports de `react-native`. Dentro do cartão, depois da mensagem, adicione o botão. Passe uma função em `onPress`. A forma com `anterior` calcula o novo valor usando o estado anterior.

```tsx
<Pressable
  accessibilityRole="button"
  onPress={() => setLido((anterior) => !anterior)}
>
  <Text>{lido ? 'Marcar como não lido' : 'Marcar como lido'}</Text>
</Pressable>
```

Para mostrar o estado no cartão, acrescente a etiqueta antes do título.

```tsx
<Text>{lido ? 'LIDO' : 'NOVO AVISO'}</Text>
```

**Checkpoint 3.** Toque uma vez. O cartão mostra “LIDO” e o botão oferece “Marcar como não lido”. Toque de novo. O cartão mostra “NOVO AVISO”. O texto indica a mudança mesmo para quem não distingue as cores.

### 10. Versão completa de App.tsx

O código abaixo é a referência final da demonstração. Ele inclui rolagem, limite de largura para telas maiores, contraste entre os estados e retorno visual durante o toque. Substitua o arquivo inteiro caso tenha perdido alguma importação durante as etapas.

```tsx
import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'

type AvisoProps = {
  titulo: string
  local: string
  mensagem: string
}

function AvisoCard({ titulo, local, mensagem }: AvisoProps) {
  const [lido, setLido] = useState(false)

  return (
    <View style={[styles.cartao, lido && styles.cartaoLido]}>
      <Text style={styles.etiqueta}>{lido ? 'LIDO' : 'NOVO AVISO'}</Text>
      <Text accessibilityRole="header" style={styles.tituloAviso}>{titulo}</Text>
      <Text style={styles.local}>{local}</Text>
      <Text style={styles.mensagem}>{mensagem}</Text>

      <Pressable
        accessibilityRole="button"
        onPress={() => setLido((anterior) => !anterior)}
        style={({ pressed }) => [
          styles.botao,
          lido && styles.botaoLido,
          pressed && styles.pressionado,
        ]}
      >
        <Text style={[styles.textoBotao, lido && styles.textoBotaoLido]}>
          {lido ? 'Marcar como não lido' : 'Marcar como lido'}
        </Text>
      </Pressable>
    </View>
  )
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.tela}>
        <StatusBar style="dark" />
        <ScrollView contentContainerStyle={styles.conteudo}>
          <Text style={styles.selo}>MURAL ACADÊMICO</Text>
          <Text accessibilityRole="header" style={styles.titulo}>Avisos do Campus</Text>
          <Text style={styles.subtitulo}>Informações da turma em um só lugar.</Text>

          <AvisoCard
            titulo="Mudança de sala"
            local="Hoje, 19h • Sala 204"
            mensagem="A aula de PDM será no segundo andar."
          />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#F6F5EC' },
  conteudo: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    padding: 24,
    paddingBottom: 32,
    gap: 12,
  },
  selo: { color: '#146754', fontSize: 12, fontWeight: '700', letterSpacing: 2 },
  titulo: { color: '#162C2C', fontSize: 32, fontWeight: '700' },
  subtitulo: { color: '#43605B', fontSize: 16, marginBottom: 12 },
  cartao: {
    backgroundColor: '#FFFFFF',
    borderColor: '#BACFC4',
    borderWidth: 1,
    borderRadius: 18,
    padding: 20,
    gap: 10,
  },
  cartaoLido: { backgroundColor: '#DFEEE3' },
  etiqueta: { color: '#146754', fontSize: 12, fontWeight: '700' },
  tituloAviso: { color: '#162C2C', fontSize: 22, fontWeight: '700' },
  local: { color: '#146754', fontSize: 15, fontWeight: '700' },
  mensagem: { color: '#43605B', fontSize: 16, lineHeight: 23 },
  botao: {
    backgroundColor: '#146754',
    borderRadius: 12,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
    marginTop: 6,
  },
  botaoLido: { backgroundColor: '#D7E8DE' },
  pressionado: { opacity: 0.75 },
  textoBotao: { color: '#FFFFFF', fontSize: 15, fontWeight: '700', textAlign: 'center' },
  textoBotaoLido: { color: '#162C2C' },
})
```

**Para explicar.** A função usada em `style` do `Pressable` recebe `pressed`, que descreve o instante do gesto. Isso é diferente de `lido`, que continua valendo depois de soltar o botão. Em `[styles.cartao, lido && styles.cartaoLido]`, o segundo estilo só entra quando o aviso foi lido. Ao recarregar o app por completo, sem contar uma atualização rápida que preserve estado, `useState(false)` volta a ser usado.

## Bloco 4 | Prática, verificação e fechamento

### 11. Desafio em dupla

1. Adicione um segundo `AvisoCard` abaixo do primeiro. Use “Entrega da atividade” como título, “Sexta-feira, 22h” como horário e “Envie o trabalho pelo ambiente da disciplina.” como mensagem. Não crie outro componente para isso.
2. Altere o subtítulo do mural para indicar sua turma. Confirme que os dois cartões continuam legíveis em uma tela estreita.
3. Marque somente o segundo aviso como lido. Confira que o primeiro continua com “NOVO AVISO”. Depois desmarque o segundo.
4. Envie uma captura da tela com os dois avisos em estados diferentes e o código final de `App.tsx`. Identifique se executou em Android, iOS ou navegador. Não inclua nomes completos, números de matrícula ou outros dados reais nos avisos.

**Extensão opcional.** Acrescente um texto de prioridade ao cartão com uma nova prop `prioridade`. A prioridade deve continuar visível depois de marcar o aviso como lido. Discuta por que prioridade e leitura não representam a mesma informação.

### 12. Como conferir a entrega

| Critério | Evidência esperada |
| --- | --- |
| Projeto executável | A tela abre em uma das opções combinadas com a turma |
| Reuso do componente | Os dois avisos usam `AvisoCard`, com dados diferentes |
| Estado independente | Marcar um aviso não altera o outro |
| Retorno acessível | Estado e ação seguinte aparecem em texto |
| Explicação | A dupla aponta uma prop, um estado e o evento que os liga no app |

### 13. Se algo sair diferente

| Sintoma | Primeiro teste |
| --- | --- |
| `node` ou `npm` não é reconhecido | Confira a instalação do Node.js e reabra o terminal |
| O Expo diz que o SDK não é compatível | Confira o SDK do projeto e a versão do Expo Go no aparelho. Use o navegador enquanto resolve |
| Horário muda no arquivo, mas não na tela | Confira se está no projeto certo, salve `App.tsx` e recarregue o app |
| Erro de módulo para a área segura | Rode `npx expo install react-native-safe-area-context` na pasta do projeto e reinicie o servidor |
| Tela vermelha após editar JSX | Leia a primeira linha do erro e confira tags, chaves e imports no trecho alterado |
| O botão muda sem ninguém tocar | Veja se `onPress` recebeu uma função em vez de executar o setter na renderização |
| Os dois cartões mudam juntos | Confira se `useState` está dentro de `AvisoCard`, e não sendo compartilhado pelo pai |
| Texto ou botão cortado em tela pequena | Mantenha o `ScrollView` e evite fixar a altura do cartão |

**Fechamento.** Peça que cada dupla explique a sequência observada. O toque dispara `onPress`, que alterna o estado `lido`, e o React atualiza os elementos que o consultam. Ao fechar, deixe a pergunta para o próximo encontro. Como exibir dez avisos usando uma única coleção de dados em vez de escrever dez cartões à mão?

## Documentação para consulta

- [Expo. Criação de projeto e opções de template](https://docs.expo.dev/more/create-expo/)
- [Expo. Preparação do ambiente](https://docs.expo.dev/get-started/set-up-your-environment/)
- [Expo. Desenvolvimento e execução](https://docs.expo.dev/get-started/start-developing/)
- [Expo. Execução web](https://docs.expo.dev/workflow/web/)
- [Expo. Ferramentas e Snack](https://docs.expo.dev/develop/tools/)
- [Expo. Área segura](https://docs.expo.dev/versions/latest/sdk/safe-area-context/)
- [React Native. Componentes básicos](https://reactnative.dev/docs/components-and-apis)
- [React Native. Layout com Flexbox](https://reactnative.dev/docs/flexbox)
- [React Native. Pressable](https://reactnative.dev/docs/pressable)
- [React. useState](https://react.dev/reference/react/useState)
