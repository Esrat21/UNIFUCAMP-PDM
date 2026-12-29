# Aula 03: Listas e formulários

O mural passa a mostrar uma lista de avisos, com busca e contagem, e ganha um formulário para publicar avisos novos.

<img src="imagens/publicado.png" width="240" alt="Mural com o aviso Prova adiada no alto da lista"> <img src="imagens/erros.png" width="240" alt="Formulário com uma mensagem de erro embaixo de cada campo">

| Arquivo | O que é |
|---|---|
| [Projeto pronto](projeto) | O app no fim da aula, em Expo e TypeScript |
| [Etapas](exemplos) | O `App.tsx` de cada passo e o desafio resolvido |
| [Slides](apresentacao.pdf) | Apresentação da aula, em PDF |

## Executar o projeto

É preciso ter o Node.js 22 ou mais novo.

```bash
cd aula-03/projeto
npm install
npx expo start
```

Leia o QR code com o Expo Go ou tecle `w` para abrir no navegador.

Se você está continuando o projeto da aula 02, não há nada para instalar: só o `App.tsx` muda.

## Voltar a uma etapa

Copie o `App.tsx` da etapa por cima do `App.tsx` do seu projeto e salve. O ponto de partida é o projeto da aula 02.

| Pasta | O que já funciona |
|---|---|
| `exemplos/1-map` | os avisos em uma lista de dados, com um cartão para cada um |
| `exemplos/2-flatlist` | a mesma tela com `FlatList` |
| `exemplos/3-busca` | o campo de busca e a frase para quando nada é encontrado |
| `exemplos/4-estado-no-app` | a marca de lido guardada no `App` e a contagem de novos |
| `exemplos/5-formulario` | o formulário aberto, com três campos |
| `exemplos/6-publicar` | o aviso novo no alto da lista e os campos limpos |
| `exemplos/7-validacao` | as mensagens de erro junto de cada campo |
| `exemplos/desafio-resolvido` | só os novos, marcar todos, limite no título e busca sem acento |

## Conferir os tipos

```bash
npm run typecheck
```

O app abre mesmo com erro de tipo. Vale conferir antes de entregar.
