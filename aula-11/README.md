# Aula 11: Banco de dados no aparelho

Guardar os avisos em um banco SQLite dentro do celular, com busca, filtro e uma mudança de versão que não perde o que a pessoa já tinha.

<img src="imagens/sonovos.png" width="240" alt="Lista mostrando só os avisos novos"> <img src="imagens/novo.png" width="240" alt="Formulário com a escolha de categoria">

| Arquivo | O que é |
|---|---|
| [Projeto pronto](projeto) | O app no fim da aula, em Expo e TypeScript |
| [Etapas](exemplos) | Os arquivos que mudam em cada passo |
| [Laboratório](laboratorio) | Consultas SQL no computador, sem app e sem instalar pacotes |
| [Slides](https://docs.google.com/presentation/d/17fbaHIX33GcuZSWqDlv_Eb86Xhq2g3k65DMMDRtPjtA/edit) | Apresentação da aula, no Google Slides |

## Treinar SQL no computador

É preciso ter o Node.js 22 ou mais novo. O SQLite já vem dentro dele.

```bash
cd aula-11/laboratorio
node sql.mjs
```

Digite uma consulta e termine com ponto e vírgula. `.zerar` volta à tabela do começo e `.sair` fecha.

| Programa | Para que serve |
|---|---|
| `node sql.mjs` | escrever consultas e ver o resultado |
| `node busca.mjs "Copo d'água"` | comparar o texto colado na consulta com o texto entregue no `?` |
| `node versoes.mjs` | ver dois aparelhos subirem para a versão nova do banco |
| `node versoes.mjs --falha` | ver o que acontece quando a mudança falha no meio |

O aviso `ExperimentalWarning: SQLite is an experimental feature` pode ser ignorado. Se aparecer `No such built-in module: node:sqlite`, atualize o Node.js.

## Executar o app

```bash
cd aula-11/projeto
npm install
npx expo start
```

Abra no celular, com o Expo Go, ou no emulador Android. A partir desta aula o app não abre no navegador: o SQLite que ele usa é código nativo do celular.

Para usar o banco no seu próprio projeto:

```bash
npx expo install expo-sqlite
```

Confira se `"expo-sqlite"` entrou na lista `plugins` do `app.json`.

## Voltar a uma etapa

O ponto de partida é o projeto da aula 9. Copie o conteúdo da pasta por cima do seu projeto. As pastas têm só os arquivos que mudam, por isso use uma depois da outra, na ordem.

| Pasta | O que já funciona |
|---|---|
| `exemplos/1-tabela` | a tabela é criada, e a lista vem do banco |
| `exemplos/2-gravar` | o aviso publicado e a marca de lido sobrevivem ao fechar o app |
| `exemplos/3-apagar` | apagar um aviso, com pergunta antes |
| `exemplos/4-categoria` | versão 2 do banco, com categoria |
| `exemplos/5-filtro-e-busca` | busca e filtro feitos pelo banco; é o app do fim da aula |

No passo 1, apague também `app/ciclo.tsx` e `dados/CicloContexto.tsx`, que eram da aula 5.

Para recomeçar com o banco vazio enquanto programa, mude o nome em `ARQUIVO`, no arquivo `dados/banco.ts`.
