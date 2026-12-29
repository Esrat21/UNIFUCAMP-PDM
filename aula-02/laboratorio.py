"""Apoio do caderno da Aula 02: executa o app em um quadro dentro do próprio caderno.

preparar() cria a pasta laboratorio/ com o projeto e as dependências.
mostrar()  confere os tipos, monta a versão web e devolve o app em um quadro.
"""
import html
import os
import re
import shutil
import subprocess
import sys
import warnings
from pathlib import Path

AULA = Path(__file__).resolve().parent
PASTA = AULA / 'laboratorio'


def _executar(comando, pasta=PASTA):
    programa = shutil.which(comando[0]) or comando[0]
    ambiente = {**os.environ, 'CI': '1', 'EXPO_NO_TELEMETRY': '1'}
    return subprocess.run([programa, *comando[1:]], cwd=pasta, env=ambiente,
                          capture_output=True, text=True, encoding='utf-8')


def _versao_do_node():
    if not shutil.which('node'):
        return 0
    return int(re.search(r'\d+', _executar(['node', '-v'], AULA).stdout)[0])


def preparar():
    if _versao_do_node() < 22 and 'google.colab' in sys.modules:
        print('Atualizando o Node.js do Colab...')
        subprocess.run('npm install -g n && n 22', shell=True, capture_output=True)
    if _versao_do_node() < 22:
        print('Instale o Node.js LTS (nodejs.org), reabra o caderno e execute esta célula de novo.')
        return
    PASTA.mkdir(exist_ok=True)
    for nome in ('App.tsx', 'app.json', 'index.ts', 'package.json', 'package-lock.json', 'tsconfig.json'):
        shutil.copy(AULA / 'projeto' / nome, PASTA / nome)
    if not (PASTA / 'node_modules').exists():
        print('Instalando as dependências. Só acontece na primeira vez.')
        resultado = _executar(['npm', 'ci', '--no-audit', '--no-fund'])
        if resultado.returncode:
            print('A instalação falhou:\n', resultado.stderr[-1500:])
            return
    print('Laboratório pronto.')


def mostrar(altura=640, largura=360):
    from IPython.display import HTML
    tipos = _executar(['npx', 'tsc', '--noEmit', '--pretty', 'false'])
    if tipos.returncode:
        print('O TypeScript encontrou um problema. Leia a primeira linha:\n')
        print(tipos.stdout)
        return None
    print('Tipos conferidos: nenhum erro.')
    saida = _executar(['npx', 'expo', 'export', '--platform', 'web', '--output-dir', 'dist'])
    if saida.returncode:
        print('O app não foi montado:\n', (saida.stderr or saida.stdout)[-1500:])
        return None
    pagina = (PASTA / 'dist' / 'index.html').read_text(encoding='utf-8')

    def embutir(m):
        codigo = (PASTA / 'dist' / m[1].lstrip('/')).read_text(encoding='utf-8')
        return '<script>' + codigo.replace('</script', '<\\/script') + '</script>'

    # O código vai para o fim do body, porque o app procura o elemento root ao iniciar.
    codigos = [embutir(m) for m in re.finditer(r'<script[^>]*src="([^"]+)"[^>]*></script>', pagina)]
    pagina = re.sub(r'<script[^>]*src="[^"]+"[^>]*></script>', '', pagina)
    pagina = pagina.replace('</body>', ''.join(codigos) + '</body>')
    warnings.filterwarnings('ignore', message='Consider using IPython.display.IFrame')
    return HTML(f'<iframe srcdoc="{html.escape(pagina)}" width="{largura}" height="{altura}" '
                'style="border: 1px solid #999; border-radius: 16px"></iframe>')
