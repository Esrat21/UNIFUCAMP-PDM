"""Aula 01 de PDM: quando a rede falha. Código do caderno em arquivo único."""

# Aula 01: Quando a rede falha

# Preparar

#@title Desenho do celular (só executar)
import textwrap
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Circle

VERDE, TINTA, CINZA, FUNDO = '#146754', '#162C2C', '#43605B', '#E9EFEC'
FAIXAS = {'alerta': '#FFE9A8', 'certo': '#CFE0D7'}


def caixa(ax, x, y, w, h, cor, raio=8):
    ax.add_patch(FancyBboxPatch((x + raio, y + raio), w - 2 * raio, h - 2 * raio,
                                boxstyle=f'round,pad={raio}', facecolor=cor, edgecolor='none'))


def desenhar(ax, tela, legenda=''):
    """Desenha uma tela descrita por um dicionário: titulo, faixa, cartoes e botao."""
    ax.set_xlim(-6, 306), ax.set_ylim(432, -6), ax.set_aspect('equal'), ax.axis('off')
    caixa(ax, -6, -6, 312, 412, '#1A1A1A', 30)
    caixa(ax, 0, 0, 300, 400, FUNDO, 25)
    ax.add_patch(Circle((150, 17), 6, color='#1A1A1A'))
    ax.text(18, 58, tela['titulo'], fontsize=17, weight='bold', color=TINTA, va='center')
    y = 82
    if tela.get('faixa'):
        texto, tipo = tela['faixa']
        linhas = textwrap.wrap(texto, 34)
        altura = 18 + 15 * len(linhas)
        caixa(ax, 16, y, 268, altura, FAIXAS[tipo], 6)
        ax.text(28, y + altura / 2, '\n'.join(linhas), fontsize=9.5, color=TINTA, va='center')
        y += altura + 10
    for titulo, detalhe in tela.get('cartoes', []):
        linhas = textwrap.wrap(titulo, 27)
        altura = 42 + 21 * len(linhas)
        caixa(ax, 16, y, 268, altura, 'white', 6)
        ax.text(28, y + 14, '\n'.join(linhas), fontsize=11.5, weight='bold', color=TINTA, va='top')
        ax.text(28, y + altura - 17, detalhe, fontsize=9.5, color=VERDE, va='center')
        y += altura + 10
    if tela.get('botao'):
        caixa(ax, 16, 345, 268, 36, VERDE, 6)
        ax.text(150, 363, tela['botao'], fontsize=10.5, weight='bold', color='white', ha='center', va='center')
    ax.text(150, 422, legenda, fontsize=11, ha='center', va='center', color='#1A1A1A')


def mostrar(*telas, legendas=()):
    """Aceita aplicativos ou telas prontas, lado a lado."""
    telas = [t if isinstance(t, dict) else t.tela() for t in telas]
    legendas = list(legendas) + [''] * (len(telas) - len(legendas))
    fig, eixos = plt.subplots(1, len(telas), figsize=(3.4 * len(telas), 4.75), squeeze=False)
    for ax, tela, legenda in zip(eixos[0], telas, legendas):
        desenhar(ax, tela, legenda)
    fig.tight_layout(pad=.3, w_pad=1.5)
    plt.show()

# 1. A rede e o servidor

class SemConexao(Exception):
    """O pedido saiu, mas nenhuma resposta voltou."""


class Rede:
    def __init__(self):
        self.ligada = True

    def chamar(self, funcao, *dados):
        if not self.ligada:
            raise SemConexao
        return funcao(*dados)


class Servidor:
    def __init__(self):
        self.avisos = []

    def listar_avisos(self):
        return list(self.avisos)


rede = Rede()
servidor = Servidor()
servidor.avisos = [('Aula de PDM', 'Terça-feira, 19h, sala 204'),
                   ('Entrega da atividade', 'Sexta-feira, 22h')]

rede.chamar(servidor.listar_avisos)

# 2. Um aplicativo que não guarda nada

class AppSemCopia:
    def __init__(self, rede, servidor):
        self.rede, self.servidor = rede, servidor
        self.avisos, self.erro = [], False

    def atualizar(self):
        try:
            self.avisos = self.rede.chamar(self.servidor.listar_avisos)
            self.erro = False
        except SemConexao:
            self.avisos, self.erro = [], True

    def tela(self):
        if self.erro:
            return {'titulo': 'Avisos', 'cartoes': [('Não foi possível buscar os avisos', 'Verifique a conexão')],
                    'botao': 'Tentar de novo'}
        return {'titulo': 'Avisos', 'cartoes': self.avisos, 'botao': 'Atualizar'}


app = AppSemCopia(rede, servidor)
app.atualizar()
mostrar(app)

rede.ligada = False
app.atualizar()
mostrar(app)

# 3. Guardar uma cópia

class AppComCopia:
    def __init__(self, rede, servidor, armazenamento):
        self.rede, self.servidor = rede, servidor
        self.armazenamento = armazenamento
        self.avisos = armazenamento.get('avisos', [])
        self.faixa = None

    def atualizar(self, agora):
        try:
            self.avisos = self.rede.chamar(self.servidor.listar_avisos)
            self.armazenamento['avisos'] = self.avisos
            self.armazenamento['hora'] = agora
            self.faixa = ('Atualizado agora', 'certo')
        except SemConexao:
            hora = self.armazenamento.get('hora')
            if hora:
                self.faixa = (f'Sem internet. Lista de {hora}.', 'alerta')
            else:
                self.faixa = ('Sem internet e nenhuma lista guardada.', 'alerta')

    def tela(self):
        return {'titulo': 'Avisos', 'faixa': self.faixa, 'cartoes': self.avisos, 'botao': 'Atualizar'}


celular = {}  # o armazenamento deste aparelho
rede.ligada = True
app = AppComCopia(rede, servidor, celular)
app.atualizar('segunda, 18h40')
antes = app.tela()

# A secretaria muda a sala no servidor.
servidor.avisos[0] = ('Mudança de sala', 'Terça-feira, 19h, sala 305')

rede.ligada = False
app.atualizar('terça, 18h56')
elevador = app.tela()

rede.ligada = True
app.atualizar('terça, 18h59')
mostrar(antes, elevador, app, legendas=('segunda, 18h40', 'terça, sem sinal', 'terça, sinal de volta'))

# 4. Carregando, vazio e erro

def tela_de_avisos(situacao, avisos=()):
    if situacao == 'carregando':
        return {'titulo': 'Avisos', 'faixa': ('Buscando avisos...', 'certo')}
    if situacao == 'erro':
        return {'titulo': 'Avisos', 'cartoes': [('Não foi possível buscar os avisos', 'O servidor não respondeu')],
                'botao': 'Tentar de novo'}
    if not avisos:
        return {'titulo': 'Avisos', 'cartoes': [('Nenhum aviso hoje', 'Quando houver, aparece aqui')]}
    return {'titulo': 'Avisos', 'cartoes': avisos}


mostrar(tela_de_avisos('carregando'), tela_de_avisos('pronto'), tela_de_avisos('erro'),
        tela_de_avisos('pronto', servidor.avisos), legendas=('carregando', 'vazio', 'erro', 'com avisos'))

# 5. O sistema encerrou o aplicativo

class Pedido:
    """Tela de pedido. salvar_ao_sair decide se o texto vai para o armazenamento."""

    def __init__(self, armazenamento, salvar_ao_sair):
        self.armazenamento, self.salvar_ao_sair = armazenamento, salvar_ao_sair
        self.texto = armazenamento.get('rascunho', '')

    def ir_para_segundo_plano(self):
        if self.salvar_ao_sair:
            self.armazenamento['rascunho'] = self.texto

    def tela(self):
        if self.texto:
            return {'titulo': 'Novo pedido', 'cartoes': [(self.texto, 'Rascunho')], 'botao': 'Enviar'}
        return {'titulo': 'Novo pedido', 'cartoes': [('(vazio)', 'Escreva o seu pedido')], 'botao': 'Enviar'}


resultados = []
for salvar in (False, True):
    aparelho = {}
    pedido = Pedido(aparelho, salvar)
    pedido.texto = 'Preciso da declaração de matrícula'
    pedido.ir_para_segundo_plano()  # o telefone tocou
    del pedido                      # o sistema encerrou: a memória se foi
    resultados.append(Pedido(aparelho, salvar))  # a pessoa abriu de novo

mostrar(*resultados, legendas=('não salvou ao sair', 'salvou ao sair'))

# 6. Salvo, na fila e recebido

class Secretaria:
    def __init__(self):
        self.recebidos = []

    def receber(self, texto):
        self.recebidos.append(texto)
        return 'recebido'


class AppDePedidos:
    def __init__(self, rede, secretaria):
        self.rede, self.secretaria = rede, secretaria
        self.fila, self.faixa = [], None

    def enviar(self, texto):
        self.fila.append(texto)
        self.tentar()

    def tentar(self):
        try:
            while self.fila:
                self.rede.chamar(self.secretaria.receber, self.fila[0])
                self.fila.pop(0)  # só sai da fila depois da confirmação
            self.faixa = ('Recebido pela secretaria', 'certo')
        except SemConexao:
            self.faixa = ('Aguardando conexão para enviar', 'alerta')

    def tela(self):
        return {'titulo': 'Novo pedido', 'faixa': self.faixa,
                'cartoes': [('Preciso da declaração de matrícula', f'Pedidos na fila: {len(self.fila)}')]}


secretaria = Secretaria()
rede.ligada = False
app = AppDePedidos(rede, secretaria)
app.enviar('Declaração de matrícula')
sem_sinal = app.tela()

rede.ligada = True
app.tentar()
mostrar(sem_sinal, app, legendas=('sem sinal', 'sinal de volta'))
print('A secretaria recebeu:', secretaria.recebidos)

# 7. E se só a resposta se perder?

class RedeRuim(Rede):
    """Entrega o pedido, mas perde a primeira resposta."""

    def __init__(self):
        super().__init__()
        self.perder_proxima = True

    def chamar(self, funcao, *dados):
        resposta = super().chamar(funcao, *dados)
        if self.perder_proxima:
            self.perder_proxima = False
            raise SemConexao
        return resposta


secretaria = Secretaria()
app = AppDePedidos(RedeRuim(), secretaria)
app.enviar('Declaração de matrícula')
print('Depois da 1ª tentativa, o app mostra:', app.faixa[0])
app.tentar()
print('Depois da 2ª tentativa, o app mostra:', app.faixa[0])
print('A secretaria recebeu:', secretaria.recebidos)

class SecretariaCuidadosa:
    def __init__(self):
        self.recebidos = {}

    def receber(self, pedido):
        numero, texto = pedido
        if numero not in self.recebidos:
            self.recebidos[numero] = texto
        return 'recebido'


secretaria = SecretariaCuidadosa()
app = AppDePedidos(RedeRuim(), secretaria)
app.enviar((17, 'Declaração de matrícula'))
app.tentar()
print('O app mostra:', app.faixa[0])
print('A secretaria recebeu:', secretaria.recebidos)

# 8. Esconder o botão não protege

def publicar_sem_conferir(pessoa, aviso):
    return 201, f'publicado: {aviso}'


def publicar(pessoa, aviso):
    if pessoa['perfil'] != 'secretaria':
        return 403, 'esta pessoa não pode publicar'
    return 201, f'publicado: {aviso}'


aluna = {'nome': 'Bia', 'perfil': 'aluna'}
print('Servidor que não confere:', publicar_sem_conferir(aluna, 'Hoje não tem aula'))
print('Servidor que confere:    ', publicar(aluna, 'Hoje não tem aula'))
print('Secretaria:              ', publicar({'nome': 'Rui', 'perfil': 'secretaria'}, 'Mudança de sala'))

# Exercícios

class AppComErro(AppComCopia):
    def atualizar(self, agora):
        self.faixa = ('Atualizado agora', 'certo')
        try:
            self.avisos = self.rede.chamar(self.servidor.listar_avisos)
        except SemConexao:
            pass


rede.ligada = False
app = AppComErro(rede, servidor, dict(celular))
app.atualizar('quarta, 8h')
mostrar(app)

def recentes(avisos, limite=30):
    # avisos é uma lista de pares (título, idade em dias)
    return avisos  # mude esta linha


exemplo = [('Mudança de sala', 0), ('Calendário', 30), ('Aviso antigo', 45)]
recentes(exemplo)  # o esperado é ficar com os dois primeiros

def tela_do_anexo(permitiu):
    return {'titulo': 'Anexo', 'cartoes': [('Escreva aqui', 'Escreva aqui')], 'botao': '...'}


mostrar(tela_do_anexo(True), tela_do_anexo(False), legendas=('permitiu', 'negou'))

# Gabarito

#@title Resposta do exercício 2
class AppCorrigido(AppComCopia):
    def atualizar(self, agora):
        try:
            self.avisos = self.rede.chamar(self.servidor.listar_avisos)
            self.faixa = ('Atualizado agora', 'certo')
        except SemConexao:
            self.faixa = (f"Sem internet. Lista de {self.armazenamento['hora']}.", 'alerta')


rede.ligada = False
app = AppCorrigido(rede, servidor, dict(celular))
app.atualizar('quarta, 8h')
mostrar(app)

#@title Resposta do exercício 3
def recentes(avisos, limite=30):
    return [(titulo, dias) for titulo, dias in avisos if dias <= limite]


print(recentes(exemplo))
print('É uma regra da lógica: não depende de como a tela é desenhada nem de onde o dado veio.')

#@title Resposta do exercício 4
def tela_do_anexo(permitiu):
    if permitiu:
        return {'titulo': 'Anexo', 'cartoes': [('Fotografe o documento', 'A foto aparece aqui antes do envio')],
                'botao': 'Tirar foto'}
    return {'titulo': 'Anexo', 'faixa': ('Sem acesso à câmera. Você ainda pode anexar um arquivo.', 'alerta'),
            'botao': 'Escolher um arquivo'}


mostrar(tela_do_anexo(True), tela_do_anexo(False), legendas=('permitiu', 'negou'))

#@title Uma resposta para o desafio
class AppCompleto:
    def __init__(self, rede, servidor, secretaria, armazenamento):
        self.rede, self.servidor, self.secretaria = rede, servidor, secretaria
        self.dados = armazenamento
        self.dados.setdefault('avisos', []), self.dados.setdefault('fila', [])
        self.sincronizar()

    def pedir(self, numero, texto):
        self.dados['fila'].append((numero, texto))
        self.sincronizar()

    def sincronizar(self):
        try:
            while self.dados['fila']:
                self.rede.chamar(self.secretaria.receber, self.dados['fila'][0])
                self.dados['fila'].pop(0)
            self.dados['avisos'] = self.rede.chamar(self.servidor.listar_avisos)
            self.faixa = ('Tudo atualizado', 'certo')
        except SemConexao:
            self.faixa = (f"Sem internet. Pedidos na fila: {len(self.dados['fila'])}.", 'alerta')

    def tela(self):
        return {'titulo': 'Avisos', 'faixa': self.faixa, 'cartoes': self.dados['avisos'], 'botao': 'Atualizar'}


aparelho = {'avisos': [('Aula de PDM', 'Terça-feira, 19h, sala 204')]}
secretaria = SecretariaCuidadosa()
rede.ligada = False
app = AppCompleto(rede, servidor, secretaria, aparelho)
app.pedir(18, 'Declaração de matrícula')
primeira = app.tela()

del app  # o sistema encerrou o aplicativo
app = AppCompleto(rede, servidor, secretaria, aparelho)
segunda = app.tela()

rede.ligada = True
app.sincronizar()
mostrar(primeira, segunda, app, legendas=('sem sinal', 'aberto de novo', 'sinal de volta'))
print('A secretaria recebeu:', secretaria.recebidos)

# O que levar deste caderno
