# Ficha da caça

**Dupla ou trio:**

O alvo é o servidor da aula, ligado no seu computador. Nada de testar outro sistema.

Preencha uma linha por achado. Sem a prova, não conta.

| O que eu fiz | O que apareceu | Quem sai prejudicado | Arquivo e linha | Conserto no app, no servidor ou nos dois |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

## Perguntas para começar

1. Leia `dados/` e `telas/`. O que qualquer pessoa com o app na mão fica sabendo?
2. Peça `recados` pelo terminal. O que veio é igual ao que a tela mostra?
3. Peça dois tokens da Ana e um da secretaria. O que eles têm em comum?
4. Busque por `'` no app. O que a tela conta? Que linha de `servidor.mjs` explica isso?
5. Erre o usuário. Erre a senha. Erre muitas vezes seguidas. O que o servidor diz em cada caso?
6. Siga a senha desde o teclado: por quais lugares ela passa, e onde ela fica?

## Comandos

Na pasta `laboratorio`, com o servidor ligado em outro terminal:

```bash
node conversa.mjs entrar ana girassol12
node conversa.mjs recados TOKEN
node conversa.mjs recados TOKEN "texto da busca"
node conversa.mjs apagar TOKEN 2
node conversa.mjs apagar TOKEN 2 "Nome-do-cabecalho: valor"
```
