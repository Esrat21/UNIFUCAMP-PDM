# Aula 09: Persistência, guardar pouco

A marca de lido do Avisos do Campus passa a sobreviver quando o app fecha.

<img src="imagens/reaberto.png" width="240" alt="Lista com um aviso marcado como lido depois de reabrir o app"> <img src="imagens/giro.png" width="240" alt="Tela com indicador de carregando">

As imagens são desenhadas a partir do código do app.

| Arquivo | O que é |
|---|---|
| [Laboratório](laboratorio) | Memória, disco e JSON no terminal, sem celular e sem instalar pacotes |
| [Projeto pronto](projeto) | O app no fim da aula, em Expo e TypeScript |
| [Etapas](exemplos) | Os arquivos que mudam em cada passo e o desafio resolvido |
| [Modelo da proposta](modelo_proposta.md) | Uma página para o grupo preencher: problema, telas e dados |
| [Slides](apresentacao.pdf) | Apresentação da aula, em PDF |

## Laboratório

É preciso ter o Node.js 22 ou mais novo.

```bash
cd aula-09/laboratorio
node contador.mjs
```

| Programa | O que mostra |
|---|---|
| `contador.mjs` | um número na memória e outro no disco. Execute três vezes |
| `json.mjs` | o que muda quando um valor vira texto e volta |
| `leitura.mjs` | exercício: seis textos que podem vir do disco. Complete a função `ler` |
| `leitura-resolvida.mjs` | uma solução |

## Executar o app

```bash
cd aula-09/projeto
npm install
npx expo start
```

Leia o QR code com o Expo Go, ou tecle `w` para abrir no navegador.

**Ver o que foi guardado:** no navegador, abra as ferramentas com `F12`, aba Application (Storage, no Firefox), Local Storage. A chave é `avisos:lidos`. Troque o valor e recarregue a página.

**Fechar de verdade no celular:** tire o app da lista de recentes. Ir para a tela inicial não basta.

## Voltar a uma etapa

O ponto de partida é o projeto da aula 8. Copie os arquivos da etapa por cima dos seus, na mesma pasta, em ordem. Cada etapa conta com as anteriores.

| Pasta | O que já funciona |
|---|---|
| `exemplos/1-guardar` | a marca de lido volta depois de fechar. Execute `npm install` |
| `exemplos/2-ler-com-cuidado` | texto quebrado ou antigo não atrapalha, e o app avisa se não gravar |
| `exemplos/3-carregando` | a lista só aparece depois de lida |
| `exemplos/desafio-resolvido` | o aviso escrito pela metade também é guardado |
