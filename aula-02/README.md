# Aula 02: O primeiro app com React Native

Montar o mural Avisos do Campus, do primeiro texto na tela até o botão que marca um aviso como lido.

<img src="imagens/final.png" width="240" alt="Aviso novo"> <img src="imagens/final-lido.png" width="240" alt="O mesmo aviso marcado como lido">

| Arquivo | O que é |
|---|---|
| [Projeto pronto](projeto) | O app completo, em Expo e TypeScript |
| [Etapas](exemplos) | O `App.tsx` de cada passo da aula e o desafio resolvido |
| [Caderno da aula](Aula_02_Primeiro_app.ipynb) | As mesmas etapas com o app funcionando na página. Abre no Google Colab |
| [Slides](apresentacao.pdf) | Apresentação da aula, em PDF |
| [laboratorio.py](laboratorio.py) | Usado pelo caderno para montar e mostrar o app |

## Executar o projeto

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
| `exemplos/desafio-resolvido` | dois avisos e a prioridade opcional |
