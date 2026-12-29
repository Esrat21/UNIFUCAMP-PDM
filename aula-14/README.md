# Aula 14: Áudio e vídeo

O aviso ganha um recado de voz, e o app, um vídeo de ajuda com legenda.

<img src="imagens/detalhe.png" width="240" alt="Aviso com o recado de voz tocando"> <img src="imagens/ajuda.png" width="240" alt="Tela Como usar, com o vídeo e a legenda embaixo">

| Arquivo | O que é |
|---|---|
| [projeto](projeto) | O app no fim da aula, em Expo e TypeScript |
| [projeto/componentes/CampoVoz.tsx](projeto/componentes/CampoVoz.tsx) | Gravar, com permissão e limite de 60 segundos |
| [projeto/componentes/TocadorDeVoz.tsx](projeto/componentes/TocadorDeVoz.tsx) | Ouvir, pausar e voltar ao começo |
| [projeto/app/ajuda.tsx](projeto/app/ajuda.tsx) | O vídeo com legenda |
| [exemplos](exemplos) | Os arquivos que mudam em cada passo e o desafio resolvido |
| [apresentacao.pdf](apresentacao.pdf) | Slides da aula |

## Executar o app

É preciso ter o Node.js 22 ou mais novo.

1. Ligue o servidor em um terminal, na pasta `projeto`, e deixe aberto:

```bash
node servidor/servidor.mjs
```

2. Copie `.env.exemplo` para `.env` e troque o endereço pelo que o servidor mostrou. No emulador Android, use `http://10.0.2.2:3333`.
3. Em outro terminal, na mesma pasta:

```bash
npm install
npx expo start
```

Sem o servidor o app também abre: o aviso e o recado ficam no aparelho, esperando o envio.

No emulador, ligue o uso do microfone do computador nas opções do próprio emulador. Sem isso, a gravação sai muda.

## Testar interrupções

Grave um recado e, no meio, troque de app ou peça que alguém ligue para você. Volte, termine e ouça o que ficou. O resultado muda de um aparelho para outro.

## Voltar a uma etapa

O ponto de partida é o projeto da aula 13. Copie o conteúdo da pasta por cima do seu projeto. As pastas têm só os arquivos que mudam, por isso use uma depois da outra, na ordem.

| Pasta | O que já funciona |
|---|---|
| `exemplos/1-gravar` | gravar um recado, com o caminho de quem não permite o microfone |
| `exemplos/2-ouvir` | ouvir antes de publicar, e parar sozinho em 60 segundos |
| `exemplos/3-guardar` | o recado fica guardado, toca no aviso e sai quando ele é apagado |
| `exemplos/4-video` | a tela Como usar, com o vídeo |
| `exemplos/5-legenda` | a legenda no tempo certo; é o app do fim da aula |
| `exemplos/desafio-resolvido` | não dá para publicar nem sair no meio da gravação sem perceber |

As bibliotecas entram em dois momentos:

```bash
npx expo install expo-audio      # passo 1
npx expo install expo-video      # passo 4
```

Quem usa o app compilado, e não o Expo Go, precisa compilar de novo depois de cada instalação.

Fez o desafio da aula 13? O passo 3 troca `dados/banco.ts` e `dados/rede.ts`, que você tinha mudado. Junte as mudanças à mão ou guarde uma cópia antes.

O recado fica só no aparelho de quem publicou. O servidor da aula guarda tudo na memória: se ele for desligado e ligado de novo, os avisos enviados somem dos celulares na próxima atualização, com os recados.
