# Aula 04: Navegação e organização

O mural deixa de caber em um arquivo só. Cada assunto ganha o seu arquivo, e o app passa a ter três telas: a lista, um aviso e o formulário.

<img src="imagens/lista.png" width="220" alt="Lista de avisos com cabeçalho verde"> <img src="imagens/det.png" width="220" alt="Tela de um aviso, com a seta de voltar no cabeçalho">

| Arquivo | O que é |
|---|---|
| [Projeto pronto](projeto) | O app no fim da aula, em Expo e TypeScript |
| [Etapas](exemplos) | Os arquivos que mudam em cada passo e o desafio resolvido |
| [Slides](apresentacao.pdf) | Apresentação da aula, em PDF |

## Executar o projeto

É preciso ter o Node.js 22 ou mais novo.

```bash
cd aula-04/projeto
npm install
npx expo start
```

Leia o QR code com o Expo Go ou tecle `w` para abrir no navegador.

## Continuar o projeto da aula 03

1. Pare o Expo com Ctrl+C e instale os pacotes de navegação:

   ```bash
   npx expo install expo-router react-native-screens expo-linking expo-constants
   ```

2. No `package.json`, troque a entrada: `"main": "expo-router/entry"`.
3. No `app.json`, dentro de `"expo"`, confira `"scheme": "avisoscampus"` e `"plugins": ["expo-router"]`.
4. Crie `app/_layout.tsx` e `app/index.tsx`. Depois apague `App.tsx` e `index.ts`.
5. Limpe a memória do Expo e abra de novo:

   ```bash
   npx expo start --clear
   ```

## Onde fica cada coisa

| Pasta | O que tem | Exemplo |
|---|---|---|
| `app` | as telas; o nome do arquivo vira o endereço | `app/aviso/[id].tsx` atende `/aviso/2` |
| `componentes` | peças que as telas usam | `AvisoCard.tsx` |
| `dados` | a lista, os tipos e as regras | `AvisosContexto.tsx` |
| `estilos` | as cores do app | `cores.ts` |

## Voltar a uma etapa

O ponto de partida é o projeto da aula 03. Copie os arquivos da etapa por cima dos seus, nos mesmos lugares, em ordem. Cada etapa conta com as anteriores. Apague o que a tabela pede.

| Pasta | O que já funciona | Apague do seu projeto |
|---|---|---|
| `exemplos/1-dividir` | o mesmo app, dividido em arquivos | |
| `exemplos/2-rotas` | a lista aberta pelo Expo Router, com cabeçalho; execute `npm install` | `App.tsx` e `index.ts` |
| `exemplos/3-detalhe` | o toque no cartão abre o aviso; a marca de lido ainda se perde | |
| `exemplos/4-contexto` | a mesma lista em todas as telas | |
| `exemplos/5-novo` | o formulário em uma tela própria | `componentes/Formulario.tsx` |
| `exemplos/desafio-resolvido` | tela Sobre, apagar aviso e título no cabeçalho | |

## Se aparecer "Welcome to Expo"

O Expo Router não achou as telas. Confira se a pasta se chama `app`, em minúsculas, se está ao lado do `package.json` e se tem um `index.tsx`. Depois execute `npx expo start --clear`.

## Conferir os tipos

```bash
npm run typecheck
```

O app abre mesmo com erro de tipo. Vale conferir antes de entregar.
