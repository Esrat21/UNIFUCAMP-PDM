-- O mural do laboratório. No app, criado_em guarda milissegundos; aqui são números pequenos, para ler na tela.
CREATE TABLE avisos (
  id TEXT PRIMARY KEY NOT NULL,
  titulo TEXT NOT NULL,
  local TEXT NOT NULL,
  categoria TEXT NOT NULL DEFAULT 'geral',
  lido INTEGER NOT NULL DEFAULT 0,
  criado_em INTEGER NOT NULL
);

INSERT INTO avisos (id, titulo, local, categoria, lido, criado_em) VALUES
  ('1', 'Mudança de sala', 'Sala 204', 'aula', 1, 10),
  ('2', 'Biblioteca fecha mais cedo', 'Biblioteca', 'geral', 0, 20),
  ('3', 'Carona para Coromandel', 'Portão 2', 'carona', 0, 30),
  ('4', 'Prova de Cálculo', 'Sala 101', 'aula', 0, 40),
  ('5', 'Palestra de segurança', 'Auditório', 'evento', 1, 50),
  ('6', 'Carona para Patrocínio', 'Portão 1', 'carona', 1, 60);
