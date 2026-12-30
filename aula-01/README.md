# Aula 01: Fundamentos de programação móvel

O que acontece entre o toque na tela e a resposta, e o que um aplicativo precisa fazer quando esse caminho falha.

<img src="imagens/sem-sinal.png" width="240" alt="App sem internet, mostrando a lista guardada e a data em que ela chegou"> <img src="imagens/sinal-de-volta.png" width="240" alt="O mesmo app com o sinal de volta e a sala nova">

| Arquivo | O que é |
|---|---|
| [Projeto pronto](projeto) | O app Quando a rede falha, em Expo e TypeScript, com uma rede que você liga e desliga |
| [Etapas](exemplos) | O `App.tsx` de cada passo |
| [Exercícios](exercicios) | O ponto de partida dos exercícios 2 a 4 |
| [Slides](https://docs.google.com/presentation/d/1fMDf0qkraYvhLOUCSL8fnoDZ_vz0ms61D54SrBUwjLg/edit) | Apresentação da aula, no Google Slides |

## Executar o app

É preciso ter o Node.js 22 ou mais novo.

```bash
cd aula-01/projeto
npm install
npx expo start
```

Leia o QR code com o Expo Go ou tecle `w` para abrir no navegador.

A parte de cima da tela é o app. A parte escura, embaixo, é o painel: ele controla a rede e o servidor, que são de mentira e ficam no seu aparelho.

| No painel | O que faz |
|---|---|
| Rede | ligada, desligada ou uma que perde a primeira resposta do servidor |
| Servidor | o que a secretaria publicou: aula na sala 204, mudança para a 305 ou nenhum aviso |
| Pedidos na secretaria | quantos pedidos chegaram ao servidor |
| Fechar e abrir o app | esvazia a memória do app, como quando o sistema o encerra |
| Zerar tudo | apaga também o que ficou guardado |

## Trocar de etapa

Copie o `App.tsx` da etapa por cima do `App.tsx` que está em `projeto` e salve.

| Pasta | O que observar |
|---|---|
| `exemplos/1-sem-copia` | a lista some quando a rede cai. É o `App.tsx` que já vem no projeto |
| `exemplos/2-com-copia` | a última lista fica guardada e diz de quando é |
| `exemplos/3-quatro-telas` | carregando, lista, vazio e erro são telas diferentes |
| `exemplos/4-rascunho` | o texto que some, ou não, quando o app fecha. Troque o valor de `SALVAR` |
| `exemplos/5-fila` | o pedido que espera a rede e pode chegar duas vezes. Troque o valor de `COM_NUMERO` |
| `exemplos/6-quem-confere` | esconder o botão não impede o pedido. Troque o valor de `CONFERE_QUEM_PEDE`, em `simulador/servidor.ts` |

## Exercícios

Escreva o que você espera ver antes de tocar em cada botão.

1. **Preveja.** Use as etapas 1 e 2. O que aparece ao tocar em Atualizar com a rede ligada e com a rede desligada, em cada etapa? São quatro respostas.
2. **A frase errada.** Em `exercicios/2-atualizado-agora`, o app diz "Atualizado agora" mesmo sem internet. Descubra por quê e conserte.
3. **Avisos antigos.** Em `exercicios/3-avisos-antigos`, esconda os avisos com mais de 30 dias. O de 30 dias ainda aparece.
4. **Câmera negada.** Em `exercicios/4-camera-negada`, quem nega a câmera fica sem saída. Dê a essa pessoa outro jeito de concluir o pedido.
5. **Tudo junto.** Junte a etapa 2 e a etapa 5 em um app só. A pessoa lê a lista e faz um pedido sem rede, fecha o app, abre de novo e nada se perde. Quando a rede volta, cada pedido chega uma vez só.

## Desafio

Em dupla. Escolham um aplicativo que vocês usam, ativem o modo avião e registrem três momentos: ao abrir, ao atualizar e ao enviar algo.

Entreguem uma página com:

- as três telas, desenhadas ou fotografadas, com o que o app disse em cada uma e se a frase é verdadeira;
- o que o app guardou no aparelho e como vocês descobriram;
- uma tela que vocês mudariam, com a frase nova escrita por inteiro.

Não usem imagens com dados de outras pessoas.

## Conferir os tipos

```bash
npm run typecheck
```

O app abre mesmo com erro de tipo. Vale conferir antes de entregar.
