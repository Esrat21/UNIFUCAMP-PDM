# Aula 15: Segurança em aplicativos móveis

Você recebe um app que funciona e está cheio de falhas. A tarefa é achar cada uma, com prova, consertar e testar de novo.

<img src="imagens/entrar.png" width="240" alt="Tela de entrada do app Recados da Secretaria"> <img src="imagens/recados.png" width="240" alt="Lista de recados de uma estudante">

**O combinado:** teste só este app, no servidor ligado no seu computador. Invadir dispositivo alheio para obter ou destruir dados sem autorização é crime. Não use uma senha sua nos testes, e desligue o servidor quando terminar.

| Arquivo | O que é |
|---|---|
| [App com falhas](projeto-com-falhas) | O app Recados da Secretaria e o servidor, do jeito que você recebe |
| [Laboratório](laboratorio) | Os programas de terminal, que só falam com o seu computador |
| [Ficha da caça](materiais/ficha_da_caca.md) | Para anotar cada falha, com a prova |
| [Slides](https://docs.google.com/presentation/d/1M2zIxH8kasIDT2XQXAxq_NDeN8AMZoRmi4jS65BzeMg/edit) | Apresentação da aula, no Google Slides |

## Ligar o servidor

É preciso ter o Node.js 22 ou mais novo.

```bash
cd aula-15/projeto-com-falhas
node servidor/servidor.mjs
```

Contas de teste: `ana` com a senha `girassol12` e `secretaria` com a senha `balcao-3-aberto`. Tudo fica na memória: ao reiniciar, os recados voltam ao começo.

## Falar com ele pelo terminal

Em outro terminal:

```bash
cd aula-15/laboratorio
node conversa.mjs entrar ana girassol12
node conversa.mjs recados TOKEN
```

Troque `TOKEN` pelo que apareceu na resposta. As linhas com `>` são o pedido, e as com `<`, a resposta.

## Executar o app

1. Na pasta do projeto, crie um arquivo `.env` com `EXPO_PUBLIC_API=http://ENDERECO:3333`, em que `ENDERECO` é o do seu computador na rede. No emulador Android, use `http://10.0.2.2:3333`.
2. Execute:

```bash
npm install
npx expo start
```

O app abre no celular ou no emulador. No navegador ele não funciona: o servidor não aceita pedidos vindos de uma página.
