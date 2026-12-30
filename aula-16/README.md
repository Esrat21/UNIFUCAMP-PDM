# Aula 16: Privacidade em aplicativos móveis

O Avisos do Campus deixa de pedir a localização, ganha uma tela que conta o que ele guarda sobre você e um botão que apaga. No servidor, cada aviso passa a valer 30 dias.

<img src="imagens/meus-dados.png" width="240" alt="Tela Meus dados com quatro linhas e o botão Apagar meus dados"> <img src="imagens/apagado.png" width="240" alt="A mesma tela com zeros, depois de apagar">

| Arquivo | O que é |
|---|---|
| [Projeto pronto](projeto) | O app e o servidor no fim da aula |
| [Etapas](exemplos) | Os arquivos que mudam em cada passo |
| [Laboratório](laboratorio) | Um programa que confere o prazo de 30 dias |
| [Modelo do mapa de dados](materiais/modelo_mapa_de_dados.md) | Uma página para o app do seu grupo, com um exemplo preenchido |
| [Slides](https://docs.google.com/presentation/d/1sUnd-aZ6NfYW05nPQotl0Q7QBjPZumFVCPI3HEBX6kQ/edit) | Apresentação da aula, no Google Slides |

O material explica o que a Lei Geral de Proteção de Dados diz e como isso vira código. É orientação de aula, e não parecer jurídico.

## Executar o app

É preciso ter o Node.js 22 ou mais novo. Em um terminal, ligue o servidor:

```bash
cd aula-16/projeto
node servidor/servidor.mjs
```

Na mesma pasta, copie `.env.exemplo` para `.env` e troque o endereço pelo que o servidor mostrou. No emulador Android, use `http://10.0.2.2:3333`.

Em outro terminal:

```bash
cd aula-16/projeto
npm install
npx expo start
```

O app abre no celular ou no emulador. No navegador ele não funciona, por causa do banco SQLite.

## Voltar a uma etapa

O ponto de partida é o projeto da aula 14. Cada pasta tem só os arquivos que mudam. Copie uma por cima da outra, na ordem.

| Pasta | O que muda |
|---|---|
| `exemplos/1-coleta-minima` | Sai a localização |
| `exemplos/2-meus-dados` | Coluna `meu` no banco e a tela Meus dados |
| `exemplos/3-apagar` | O botão que apaga no aparelho e avisa o servidor |
| `exemplos/4-validade` | O servidor apaga avisos com mais de 30 dias |

No passo 1, copiar não basta. Execute `npm uninstall expo-location` e apague o arquivo `dados/localizacao.ts`.

## Conferir o prazo

Com o servidor ligado:

```bash
cd aula-16/laboratorio
node validade.mjs
```

O programa publica um aviso com data de 29 dias atrás e outro com data de 31. Só o primeiro deve voltar na lista. No fim, ele apaga os dois.

## Ler a lei

[Lei 13.709, de 2018, no site do Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm). Para esta aula, comece pelos artigos 5º, 6º e 18.
