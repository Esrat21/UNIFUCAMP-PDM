# Aula 02: O primeiro app com React Native

Montar o mural Avisos do Campus, do primeiro texto na tela até o botão que marca um aviso como lido.

<img src="imagens/final.png" width="240" alt="Aviso novo"> <img src="imagens/final-lido.png" width="240" alt="O mesmo aviso marcado como lido">

| Arquivo | O que é |
|---|---|
| [Projeto pronto](projeto) | O app completo, em Expo e TypeScript |
| [Etapas](exemplos) | O `App.tsx` de cada passo da aula |
| [Slides](https://docs.google.com/presentation/d/15WuwUSz3YytSPZj7vd0RoGqInYNF3qDjsW5c93y-IwA/edit) | Apresentação da aula, no Google Slides |

## Executar o app

É preciso ter o Node.js 22 ou mais novo.

```bash
cd aula-02/projeto
npm install
npx expo start
```

Leia o QR code com o Expo Go ou tecle `w` para abrir no navegador.

## Abrir no navegador o projeto que você criou

Na pasta do seu projeto, instale o suporte web uma única vez:

```bash
npx expo install react-dom react-native-web @expo/metro-runtime
npx expo start --web
```

A pasta `projeto` já vem com ele.

## Voltar a uma etapa

Copie o `App.tsx` da etapa por cima do `App.tsx` do seu projeto e salve.

| Pasta | O que já funciona |
|---|---|
| `exemplos/1-primeira-tela` | uma frase dentro da área segura |
| `exemplos/2-textos-e-estilos` | título e subtítulo com estilo |
| `exemplos/3-cartao` | o cartão do aviso |
| `exemplos/4-props` | o componente `AvisoCard`, que recebe os dados |
| `exemplos/5-estado` | o botão que marca como lido |
| `exemplos/6-um-estado-so` | para comparar: dois cartões que dividem o mesmo estado |

## Exercícios

1. **Ache os quatro erros.**

   ```tsx
   function saudacao() {
     const [lido, setLido] = useState(false)
     return (
       <View>
         Bom dia, turma
         <Pressable onPress={setLido(true)}>
           <Text>Marcar</Text>
       </View>
     )
   }
   ```

2. **Prop ou estado?** a) o título do aviso; b) o texto que a pessoa digita em uma busca; c) a cor que a secretaria escolheu para o cartão; d) se um menu está aberto ou fechado.
3. **Conte os toques.** Dois cartões começam com `lido` igual a `false`. A pessoa toca duas vezes no botão do primeiro e três vezes no do segundo. Quanto vale `lido` em cada um?
4. **Escreva um componente.** `Contador` mostra "Vistas: 0". Cada toque no botão "Contar" soma 1.

## Desafio

Em dupla. Parta do projeto da aula e mude o `App.tsx`:

1. Acrescente um segundo `AvisoCard`: título `Entrega da atividade`, local `Sexta-feira, 22h`, mensagem `Envie o trabalho pelo ambiente da disciplina.`
2. Troque o subtítulo pelo nome da sua turma.
3. Marque só o segundo aviso como lido. O primeiro deve continuar `Novo`.
4. Para ir além: crie uma prop opcional `prioridade`, que aparece no cartão mesmo depois de lido. Por que ela é prop, e não estado?

Entreguem o `App.tsx` e uma imagem da tela com os dois avisos em situações diferentes. Não usem dados reais de colegas nos avisos.

## Conferir os tipos

```bash
npm run typecheck
```

O app abre mesmo com erro de tipo. Vale conferir antes de entregar.
