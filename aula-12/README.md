# Aula 12: Rede e uso sem conexão

O mural passa a ser o mesmo em todos os celulares, e continua funcionando quando a internet cai: o que você publica fica guardado e é enviado depois.

<img src="imagens/fila.png" width="240" alt="App sem conexão, com um aviso esperando o envio"> <img src="imagens/enviado.png" width="240" alt="App atualizado, com o aviso enviado e outro recebido">

| Arquivo | O que é |
|---|---|
| [laboratorio](laboratorio) | Programa para conversar com o servidor pelo terminal |
| [projeto](projeto) | O app no fim da aula, em Expo e TypeScript |
| [projeto/servidor](projeto/servidor) | O servidor da aula, em um arquivo, sem pacotes |
| [exemplos](exemplos) | Os arquivos que mudam em cada passo e o desafio resolvido |
| [apresentacao.pdf](apresentacao.pdf) | Slides da aula |

## Ligar o servidor

É preciso ter o Node.js 22 ou mais novo.

```bash
cd aula-12/projeto
node servidor/servidor.mjs
```

Ele mostra o endereço do computador na rede. Deixe esse terminal aberto. Os avisos ficam na memória: ao desligar, voltam os três do começo.

## Conversar com ele pelo terminal

Em outro terminal:

```bash
cd aula-12/laboratorio
node pede.mjs GET /avisos
node pede.mjs PUT /avisos/77 aviso.json
node pede.mjs DELETE /avisos/77
```

As linhas com `>` são o pedido, e as com `<`, a resposta.

## Executar o app

1. Na pasta `projeto`, copie `.env.exemplo` para `.env` e troque o endereço pelo que o servidor mostrou.
2. Abra `http://ENDERECO:3333/avisos` no navegador do celular. Se a lista aparecer em JSON, a rede está certa.
3. Execute:

```bash
npm install
npx expo start
```

| Onde o app abre | Endereço no `.env` |
|---|---|
| celular, na mesma rede do computador | o que o servidor mostrou |
| emulador Android | `http://10.0.2.2:3333` |

Mudou o `.env`? Recarregue o app com a tecla `r` no terminal do Expo.

O celular não abre o endereço? Confira se ele está no mesmo Wi-Fi, e não nos dados móveis, e se o firewall do Windows permite o Node em redes privadas. Algumas redes impedem um aparelho de falar com o outro. Nesse caso, use o roteador de um celular ou o emulador.

## Testar sem conexão

Abra o app antes de ligar o modo avião e não recarregue: no Expo Go, o código do app vem do computador. No emulador, desligar o servidor também serve de teste.

Para ver o app desistir de um servidor lento:

```bash
ATRASO=10000 node servidor/servidor.mjs           # Linux
$env:ATRASO=10000; node servidor/servidor.mjs     # Windows, PowerShell
```

## Voltar a uma etapa

O ponto de partida é o projeto da aula 11. Copie o conteúdo da pasta por cima do seu projeto. As pastas têm só os arquivos que mudam, por isso use uma depois da outra, na ordem.

| Pasta | O que já funciona |
|---|---|
| `exemplos/1-baixar` | a lista vem do servidor e fica guardada no aparelho |
| `exemplos/2-erros` | um recado para cada tipo de falha, com tempo limite |
| `exemplos/3-fila` | publicar sem conexão e enviar depois |
| `exemplos/4-apagar-e-conexao` | apagar sem conexão e envio sozinho quando a rede volta; é o app do fim da aula |
| `exemplos/desafio-resolvido` | quantidade de mudanças na fila, botão Tentar agora e limite de tamanho no formulário |

No passo 4, instale a biblioteca que avisa sobre a conexão:

```bash
npx expo install expo-network
```

O endereço usa `http` porque é uma rede de aula. Um app publicado precisa de um servidor com `https`.
