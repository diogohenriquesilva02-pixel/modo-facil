const estiloAmbar = document.createElement('style');

estiloAmbar.innerHTML = `
    :root {
        --azul-ambar: #005088;
        --laranja-ambar: #F47920;
        --cinza-fundo: #F8FAFC;
        --cinza-borda: #E2E8F0;
        --texto-principal: #1A202C;
        --texto-secundario: #64748B;
        --sucesso: #2E7D32;
    }

    .fonte-ambar {
        font-family: 'Century Gothic', AppleGothic, sans-serif;
    }

    .botao-metodo {
        display: flex; 
        align-items: center; 
        justify-content: space-between; 
        padding: 22px; 
        border: 2px solid var(--cinza-borda); 
        border-radius: 16px; 
        background: white; 
        cursor: pointer; 
        transition: all 0.3s ease;
        width: 100%;
    }

    .botao-metodo:hover {
        border-color: var(--azul-ambar);
        background: var(--cinza-fundo);
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 80, 136, 0.1);
    }

    .icone-circular {
        width: 45px;
        height: 45px;
        background: var(--cinza-fundo);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.4rem;
        color: var(--azul-ambar);
        transition: 0.3s;
    }

    .botao-metodo:hover .icone-circular {
        background: var(--azul-ambar);
        color: white;
    }
`;
document.head.appendChild(estiloAmbar);
// --- 1. CONFIGURAÇÃO INICIAL ---
const mainContent = document.getElementById('conteudo-dinamico');
const sidebar = document.querySelector('.sidebar');

// --- 2. FUNÇÃO PARA RENDERIZAR O MODO FÁCIL (BASEADO NO SEU EXCALIDRAW) ---
function carregarModoFacil() {
    // Escondemos a sidebar para foco total no idoso
    if (sidebar) sidebar.style.display = 'none';

    mainContent.innerHTML = `
        <div class="modo-facil-container" style="padding: 20px; font-family: 'Segoe UI', sans-serif;">
            <header style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px;">
                <div>
                    <h1 style="font-size: 2.2rem; margin: 0;">Olá! Como podemos ajudar hoje?</h1>
                    <p style="color: #666;">Clique na opção desejada abaixo:</p>
                </div>
                <button onclick="window.location.reload()" style="padding: 12px 25px; background: #333; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold;">
                    Desativar modo simples ⏻
                </button>
            </header>

            <!-- GRID DE 3 COLUNAS CONFORME IMAGE_78B72B.JPG -->
            <div class="grid-opcoes" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
                
                <div class="card-botao" onclick="abrirPagamentoFatura()" style="${estiloCard()}">
                    <span style="font-size: 3rem;">🧾</span>
                    <h3>PAGAR FATURA</h3>
                </div>

                <div class="card-botao" onclick="abrirRegistroFaltaEnergia()" style="${estiloCard()}">
                    <span style="font-size: 3rem;">💡</span>
                    <h3 style="margin: 10px 0;">FALTA DE ENERGIA</h3>
                </div>

                <div class="card-botao" 
                    onclick="location.href='tel:08007013001'" 
                    style="${estiloCard()}">
                    <span style="font-size: 3rem;">📞</span>
                    <h3 style="margin: 10px 0;">LIGAR PARA ÂMBAR</h3>
                </div>

                <div class="card-botao" onclick="abrirTarifaSocial()" style="${estiloCard()}">
                    <span style="font-size: 3rem;">👥</span>
                    <h3>TARIFA SOCIAL DESCONTO</h3>
                </div>

         
                <div class="card-botao" onclick="selecionarLojaManaus()" style="${estiloCard()}">
                    <span style="font-size: 3rem;">📍</span>
                    <h3 style="margin: 10px 0;">LOCALIZE UMA AGÊNCIA</h3>
                </div>

                <div class="card-botao" onclick="abrirFaturaDigital()" style="${estiloCard()}">
                    <span style="font-size: 3rem;">📱</span>
                    <h3>FATURA DIGITAL</h3>
                </div>
                
              <div class="card-botao" onclick="abrirReligacao()" style="${estiloCard()}">
                    <span style="font-size: 3rem;">⚡</span>
                    <h3>SOLICITAR RELIGAÇÃO</h3>
                </div>

               <div class="card-botao" onclick="abrirVencimentoFatura()" style="${estiloCard()}">
                    <span style="font-size: 3rem;">📅</span>
                    <h3>VENCIMENTO DA FATURA</h3>
                </div>

            </div>
        </div>
    `;
}

// --- 3. FUNÇÃO AUXILIAR DE ESTILO (PADRONIZAÇÃO) ---
function estiloCard() {
    return `
        border: 2px solid #333;
        border-radius: 15px;
        padding: 40px 20px;
        text-align: center;
        cursor: pointer;
        background: white;
        transition: transform 0.2s, background 0.2s;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        box-shadow: 2px 2px 10px rgba(0,0,0,0.1);
    `;
}

// --- 4. INICIALIZAÇÃO DE EVENTOS ---
document.addEventListener('DOMContentLoaded', function () {
    const btnModoFacil = document.getElementById('btn-modo-facil');

    if (btnModoFacil) {
        btnModoFacil.addEventListener('click', function (e) {
            e.preventDefault();
            carregarModoFacil();
        });
    }

    // Lógica para o dashboard técnico (opcional)
    const btnFaturamento = document.getElementById('btn-faturamento');
    if (btnFaturamento) {
        btnFaturamento.addEventListener('click', function (e) {
            e.preventDefault();
            mainContent.innerHTML = `
                <h2>⚡ Ciclo de Faturamento</h2>
                <div style="border: 1px solid #ccc; padding: 20px; border-radius: 8px;">
                    <p>Status: <strong>85% Saneado</strong></p>
                    <p>Valor total do lote: R$ 3.064,00</p>
                </div>
            `;
        });
    }
});
function selecionarLojaManaus() {
    // Localiza o grid e o container principal para inserir o botão voltar fora do grid
    const grid = document.querySelector('.grid-simples') || document.querySelector('.grid-opcoes');
    const container = document.querySelector('.modo-facil-container');

    if (grid) {
        // 1. Removemos o botão VOLTAR do meio dos cards para limpar o layout de 8 itens
        grid.innerHTML = `
            <div class="card-botao" onclick="abrirMapa(-3.129718012418832, -60.02497232117832)" style="${estiloCard()}">
                <span style="font-size: 3rem;">🏛️</span>
                <h3>CENTRO</h3>
            </div>
            <div class="card-botao" onclick="abrirMapa(-3.0857369812626456, -60.031333639786276)" style="${estiloCard()}">
                <span style="font-size: 3rem;">🏢</span>
                <h3>DOM PEDRO</h3>
            </div>
            <div class="card-botao" onclick="abrirMapa(-3.0346590985298807, -59.93984230960007)" style="${estiloCard()}">
                <span style="font-size: 3rem;">🏬</span>
                <h3>CIDADE DE DEUS</h3>
            </div>
            <div class="card-botao" onclick="abrirMapa(-3.0303225972511703, -59.97384469330874)" style="${estiloCard()}">
                <span style="font-size: 3rem;">🏢</span>
                <h3>CIDADE NOVA</h3>
            </div>
            <div class="card-botao" onclick="abrirMapa(-3.075677331510804, -60.024297765711744)" style="${estiloCard()}">
                <span style="font-size: 3rem;">🏬</span>
                <h3>FLORES</h3>
            </div>
            <div class="card-botao" onclick="abrirMapa(-3.1177229175803505, -60.01656136207113)" style="${estiloCard()}">
                <span style="font-size: 3rem;">🏢</span>
                <h3>PRAÇA 14</h3>
            </div>
            <div class="card-botao" onclick="abrirMapa(-3.119649785136701, -59.981639889263)" style="${estiloCard()}">
                <span style="font-size: 3rem;">🏬</span>
                <h3>JAPIIM</h3>
            </div>
            <div class="card-botao" onclick="abrirMapa(-3.075805862440211, -59.957186396143925)" style="${estiloCard()}">
                <span style="font-size: 3rem;">🏢</span>
                <h3>UAI SHOPPING</h3>
            </div>
        `;

        // 2. Adicionamos um botão de voltar elegante no topo ou na lateral, fora do grid de cards
        // Verifica se já existe um botão de voltar para não duplicar
        if (!document.getElementById('btn-voltar-flutuante')) {
            const btnVoltar = document.createElement('div');
            btnVoltar.id = 'btn-voltar-flutuante';
            btnVoltar.onclick = carregarModoFacil;
            
            // Estilo para o botão ficar no canto superior esquerdo ou logo abaixo do título
            Object.assign(btnVoltar.style, {
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 20px',
                marginBottom: '20px',
                backgroundColor: '#f1f5f9',
                borderRadius: '12px',
                cursor: 'pointer',
                fontWeight: 'bold',
                color: '#475569',
                border: '1px solid #e2e8f0',
                transition: '0.3s'
            });

            btnVoltar.innerHTML = `<span>⬅️</span> VOLTAR`;
            
            // Insere o botão antes do grid
            grid.parentNode.insertBefore(btnVoltar, grid);
        }
    }
}

function abrirMapa(latitude, longitude) {
    // O parâmetro 'q' com coordenadas abre o ponto exato no mapa
    const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
    window.open(url, '_blank');
}
function abrirRegistroFaltaEnergia() {
    const mainContent = document.getElementById('conteudo-dinamico');

    mainContent.innerHTML = `
        <div style="max-width: 800px; margin: 40px auto; padding: 30px; background: white; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); font-family: sans-serif;">
            <h2 style="color: #000; margin-top: 0;">Falta de Energia</h2>
            <p style="color: #666; margin-bottom: 25px;">Aqui você pode registrar uma falta de energia na sua Unidade Consumidora</p>
            
            <div style="margin-bottom: 20px;">
                <label style="display: block; font-weight: bold; margin-bottom: 8px;">Telefone <span style="color: red;">*</span></label>
                <div style="position: relative;">
                    <span style="position: absolute; left: 15px; top: 50%; transform: translateY(-50%); color: #666;">📞</span>
                    <input type="text" value="(92) 99274-7108" style="width: 100%; padding: 15px 15px 15px 45px; border: 1px solid #ccc; border-radius: 8px; font-size: 1.1rem; box-sizing: border-box;">
                </div>
            </div>

            <div style="margin-bottom: 25px;">
                <label style="display: block; font-weight: bold; margin-bottom: 8px;">Observação <span style="color: red;">*</span></label>
                <textarea placeholder="No mínimo 10 caracteres" style="width: 100%; height: 120px; padding: 15px; border: 1px solid #ccc; border-radius: 8px; font-size: 1.1rem; box-sizing: border-box; resize: vertical;"></textarea>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center;">
                <button onclick="carregarModoFacil()" style="padding: 15px 30px; background: #f0f0f0; border: none; border-radius: 8px; cursor: pointer; font-weight: bold;">
                    VOLTAR
                </button>
                
                <button onclick="mostrarFeedbackSucesso()" style="padding: 15px 40px; background: #4a5568; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; display: flex; align-items: center; gap: 10px;">
                    Registrar 📄
                </button>
            </div>
        </div>
    `;
}
function mostrarFeedbackSucesso() {
    // Cria o elemento do modal
    const modal = document.createElement('div');
    modal.id = 'modal-sucesso';

    // Estilização para sobrepor tudo (Overlay)
    Object.assign(modal.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: '1000'
    });

    modal.innerHTML = `
        <div style="background: white; padding: 40px; border-radius: 15px; text-align: center; max-width: 400px; box-shadow: 0 10px 25px rgba(0,0,0,0.2);">
            <div style="font-size: 4rem; margin-bottom: 20px;">✅</div>
            <h2 style="margin-bottom: 10px;">Registro enviado com sucesso!</h2>
            <p style="color: #666; margin-bottom: 30px;">Sua solicitação já está em nosso sistema para análise técnica.</p>
            <button onclick="fecharModalESair()" style="padding: 15px 40px; background: #4a5568; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; width: 100%;">
                ENTENDIDO
            </button>
        </div>
    `;

    document.body.appendChild(modal);
}

function fecharModalESair() {
    const modal = document.getElementById('modal-sucesso');
    if (modal) modal.remove();
    carregarModoFacil(); // Retorna o usuário para a tela inicial do modo simples
}

function estiloCardParcela() {
    return `
        border: 2px solid #ccc;
        border-radius: 10px;
        padding: 20px;
        text-align: center;
        cursor: pointer;
        transition: all 0.2s;
        font-family: 'Century Gothic', sans-serif;
    `;
}
function abrirFaturaDigital() {
    const mainContent = document.getElementById('conteudo-dinamico');

    mainContent.innerHTML = `
        <div style="max-width: 800px; margin: 40px auto; padding: 30px; background: white; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); font-family: 'Century Gothic', sans-serif;">
            <h2 style="color: #000; margin-top: 0;">Fatura Digital</h2>
            <p style="color: #666; margin-bottom: 25px;">Receba suas faturas mensalmente no seu e-mail, com mais segurança e sem acúmulo de papel.</p>
            
            <div style="background: #e6f7ff; border: 1px solid #91d5ff; padding: 15px; border-radius: 8px; margin-bottom: 25px; display: flex; align-items: center; gap: 10px;">
                <span>📧</span>
                <p style="margin: 0; font-size: 0.9rem; color: #0050b3;">Atualmente, suas faturas são enviadas para o e-mail <strong>xxx@exemplo.com</strong>.</p>
            </div>

            <div style="margin-bottom: 20px;">
                <label style="display: block; font-weight: bold; margin-bottom: 8px;">Seu e-mail <span style="color: red;">*</span></label>
                <input type="email" placeholder="exemplo@email.com" id="email-fatura" style="width: 100%; padding: 15px; border: 1px solid #ccc; border-radius: 8px; font-size: 1.1rem; box-sizing: border-box; font-family: 'Century Gothic';">
            </div>

            <div style="margin-bottom: 25px;">
                <label style="display: flex; align-items: center; gap: 10px; cursor: pointer;">
                    <input type="checkbox" style="width: 20px; height: 20px;">
                    <span>Concordo em receber a fatura pelo email e fisicamente.</span>
                </label>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center;">
                <button onclick="carregarModoFacil()" style="padding: 15px 30px; background: #f0f0f0; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; font-family: 'Century Gothic';">
                    VOLTAR
                </button>
                <button onclick="confirmarFaturaDigital()" style="padding: 15px 40px; background: #4a5568; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; font-family: 'Century Gothic';">
                    CONFIRMAR
                </button>
            </div>
        </div>
    `;
}

function confirmarFaturaDigital() {
    const email = document.getElementById('email-fatura').value;
    const checkbox = document.querySelector('input[type="checkbox"]');

    // Validação de E-mail e do Checkbox de concordância
    if (!email.includes('@') || email.length < 5) {
        mostrarAlertaAviso('Por favor, insira um e-mail válido para receber sua fatura.');
        return;
    }

    // Se tudo estiver OK, mostra o modal de SUCESSO (o com check verde ✅)
    mostrarFeedbackSucesso();
}
function mostrarAlertaAviso(mensagem) {
    const modal = document.createElement('div');
    modal.id = 'modal-aviso';

    Object.assign(modal.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.6)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: '2000',
        fontFamily: 'Century Gothic, sans-serif'
    });

    modal.innerHTML = `
        <div style="background: white; padding: 40px; border-radius: 20px; text-align: center; max-width: 350px; box-shadow: 0 15px 30px rgba(0,0,0,0.3);">
            <div style="font-size: 4rem; margin-bottom: 20px;">⚠️</div>
            <h2 style="margin-bottom: 15px; color: #333;">Atenção</h2>
            <p style="color: #666; line-height: 1.5; margin-bottom: 30px;">${mensagem}</p>
            <button onclick="document.getElementById('modal-aviso').remove()" style="padding: 15px; background: #4a5568; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; width: 100%; font-family: 'Century Gothic';">
                CORRIGIR
            </button>
        </div>
    `;

    document.body.appendChild(modal);
}
function abrirReligacao() {
    const mainContent = document.getElementById('conteudo-dinamico');

    mainContent.innerHTML = `
        <div style="max-width: 1000px; margin: 20px auto; padding: 30px; background: white; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); font-family: 'Century Gothic', sans-serif;">
            
            <h2 style="color: #005088; margin-top: 0; font-size: 2rem;">Religação</h2>
            <p style="color: #000000; margin-bottom: 30px;">É o restabelecimento do fornecimento de energia elétrica, mediante o pagamento das contas em atraso, quando ocorrer a suspensão por inadimplência.</p>

            <div style="border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; margin-bottom: 30px;">
                <div style="background: #f8fafc; padding: 15px; border-bottom: 1px solid #e2e8f0;">
                    <h3 style="margin: 0; font-size: 1.2rem; color: #334155;">Taxas da Religação</h3>
                </div>
                <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.9rem;">
                    <thead>
                        <tr style="background: #fff; border-bottom: 1px solid #eee;">
                            <th style="padding: 12px;">DESCRIÇÃO</th>
                            <th style="padding: 12px;">MONOFÁSICA</th>
                            <th style="padding: 12px;">BIFÁSICA</th>
                            <th style="padding: 12px;">TRIFÁSICA</th>
                            <th style="padding: 12px;">GRUPO A</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom: 1px solid #eee;">
                            <td style="padding: 12px; font-weight: bold;">RELIGAÇÃO DE URGÊNCIA</td>
                            <td style="padding: 12px;">56,22</td>
                            <td style="padding: 12px;">84,36</td>
                            <td style="padding: 12px;">140,62</td>
                            <td style="padding: 12px;">281,25</td>
                        </tr>
                        <tr>
                            <td style="padding: 12px; font-weight: bold;">RELIGAÇÃO NORMAL</td>
                            <td style="padding: 12px;">11,21</td>
                            <td style="padding: 12px;">15,44</td>
                            <td style="padding: 12px;">46,37</td>
                            <td style="padding: 12px;">140,62</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 25px;">
                <div>
                    <label style="display: block; font-weight: bold; margin-bottom: 8px;">Tipo *</label>
                    <select id="religacao-tipo" style="width: 100%; padding: 12px; border: 1px solid #ccc; border-radius: 8px; font-family: 'Century Gothic';">
                        <option value="">Selecione um...</option>
                        <option value="normal">Religação Normal</option>
                        <option value="urgencia">Religação de Urgência</option>
                    </select>
                </div>
                <div>
                    <label style="display: block; font-weight: bold; margin-bottom: 8px;">Telefone *</label>
                    <div style="position: relative;">
                        <input type="text" id="religacao-tel" value="(92) 9999-9999" style="width: 100%; padding: 12px 12px 12px 40px; border: 1px solid #ccc; border-radius: 8px; font-family: 'Century Gothic';">
                        <span style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%);">📞</span>
                    </div>
                </div>
            </div>

            <div style="background: #fffbe6; border: 1px solid #ffe58f; padding: 15px; border-radius: 8px; margin-bottom: 25px; display: flex; gap: 15px;">
                <span style="font-size: 1.5rem;">⚠️</span>
                <div style="font-size: 0.85rem; color: #856404;">
                    O campo abaixo é para inserir o comprovante de pagamento.<br>
                    <strong>ATENÇÃO!!</strong><br>
                    Caso o comprovante não esteja legível ou não comprove o pagamento efetivo das contas em atraso, o serviço será CANCELADO.
                </div>
            </div>

            <div style="margin-bottom: 25px;">
                <label style="display: block; font-weight: bold; margin-bottom: 8px;">Comprovante de pagamento *</label>
                <div onclick="document.getElementById('file-upload').click()" style="border: 2px dashed #005088; background: #f0f7ff; padding: 30px; text-align: center; border-radius: 12px; cursor: pointer;">
                    <span style="font-size: 2.5rem; display: block; margin-bottom: 10px;">☁️</span>
                    <strong style="color: #005088;">Enviar um arquivo</strong><br>
                    <small style="color: #666;">JPG, JPEG, PNG com até 20MB</small>
                    <input type="file" id="file-upload" style="display: none;">
                </div>
            </div>

            <div style="margin-bottom: 30px;">
                <label style="display: block; font-weight: bold; margin-bottom: 8px;">Observação *</label>
                <textarea id="religacao-obs" placeholder="Escreva aqui detalhes importantes..." style="width: 100%; height: 80px; padding: 12px; border: 1px solid #ccc; border-radius: 8px; font-family: 'Century Gothic'; resize: none;"></textarea>
            </div>

            <div style="display: flex; justify-content: space-between;">
                <button onclick="carregarModoFacil()" style="padding: 15px 40px; background: #fff; border: 1px solid #ccc; border-radius: 8px; cursor: pointer; font-weight: bold; font-family: 'Century Gothic';">VOLTAR</button>
                <button onclick="processarReligacaoCompleta()" style="padding: 15px 40px; background: #4a5568; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; font-family: 'Century Gothic';">SALVAR</button>
            </div>
        </div>
    `;
}

// Função de Validação e Envio
function processarReligacaoCompleta() {
    const tipo = document.getElementById('religacao-tipo').value;
    const obs = document.getElementById('religacao-obs').value;

    if (tipo === "" || obs.length < 5) {
        mostrarAlertaAviso('Por favor, selecione o Tipo de religação e preencha a Observação.');
        return;
    }

    // Se OK, mostra o sucesso
    mostrarFeedbackSucesso();
}
function abrirVencimentoFatura() {
    const mainContent = document.getElementById('conteudo-dinamico');

    mainContent.innerHTML = `
        <div style="max-width: 800px; margin: 40px auto; padding: 30px; background: white; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); font-family: 'Century Gothic', sans-serif;">
            <h2 style="color: #000; margin-top: 0;">Data de Vencimento</h2>
            <p style="color: #666; margin-bottom: 25px;">Escolha o melhor dia do mês para o vencimento da sua fatura de energia:</p>
            
            <div style="background: #f0f7ff; border: 1px solid #bae7ff; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
                <p style="margin: 0; font-size: 0.9rem; color: #0050b3;">📅 Vencimento atual: <strong>Dia 10</strong></p>
            </div>

            <div style="background: #fffbe6; border: 1px solid #ffe58f; padding: 12px 15px; border-radius: 8px; margin-bottom: 25px; display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 1.2rem;">⚠️</span>
                <p style="margin: 0; font-size: 0.85rem; color: #856404; line-height: 1.4;">
                    <strong>Atenção:</strong> Após esta alteração, uma nova mudança de vencimento só poderá ser feita após <strong>12 meses</strong>.
                </p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-bottom: 30px;">
                <div class="opcao-data" onclick="selecionarData(this, '01')" style="${estiloCardData()}">01</div>
                <div class="opcao-data" onclick="selecionarData(this, '05')" style="${estiloCardData()}">05</div>
                <div class="opcao-data" onclick="selecionarData(this, '10')" style="${estiloCardData()}">10</div>
                <div class="opcao-data" onclick="selecionarData(this, '15')" style="${estiloCardData()}">15</div>
                <div class="opcao-data" onclick="selecionarData(this, '20')" style="${estiloCardData()}">20</div>
                <div class="opcao-data" onclick="selecionarData(this, '25')" style="${estiloCardData()}">25</div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center;">
                <button onclick="carregarModoFacil()" style="padding: 15px 30px; background: #f0f0f0; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; font-family: 'Century Gothic';">
                    VOLTAR
                </button>
                <button id="btn-confirmar-venc" onclick="mostrarFeedbackSucesso()" disabled style="padding: 15px 40px; background: #ccc; color: white; border: none; border-radius: 8px; cursor: not-allowed; font-weight: bold; font-family: 'Century Gothic';">
                    ALTERAR DATA
                </button>
            </div>
        </div>
    `;
}

// Estilo auxiliar para as datas (círculos/quadrados limpos)
function estiloCardData() {
    return `
        border: 2px solid #333;
        border-radius: 12px;
        padding: 20px;
        font-size: 1.5rem;
        font-weight: bold;
        text-align: center;
        cursor: pointer;
        background: white;
        transition: all 0.2s;
    `;
}

function selecionarData(elemento, data) {
    // Reset visual
    document.querySelectorAll('.opcao-data').forEach(el => {
        el.style.background = 'white';
        el.style.color = '#000';
    });

    // Destacar selecionado
    elemento.style.background = '#4a5568';
    elemento.style.color = 'white';

    // Ativar botão
    const btn = document.getElementById('btn-confirmar-venc');
    btn.disabled = false;
    btn.style.background = '#4a5568';
    btn.style.cursor = 'pointer';
}
function abrirPagamentoFatura() {
    const modal = document.createElement('div');
    modal.id = 'modal-pagamento-global';
    modal.style = "position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(15, 23, 42, 0.8); display: flex; align-items: center; justify-content: center; z-index: 1000; backdrop-filter: blur(4px);";

    modal.innerHTML = `
        <div class="fonte-ambar" style="background: white; padding: 35px; border-radius: 24px; width: 90%; max-width: 450px; position: relative; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);">
            <button onclick="document.getElementById('modal-pagamento-global').remove()" style="position: absolute; top: 20px; right: 20px; background: #f1f5f9; border: none; width: 32px; height: 32px; border-radius: 50%; cursor: pointer; color: #64748B; font-weight: bold;">&times;</button>
            
            <h2 style="margin: 0 0 10px 0; color: #005088; text-align: center; font-size: 1.6rem;">Pagar Fatura</h2>
            
            <div style="background: #f8fafc; border: 2px dashed #cbd5e1; border-radius: 16px; padding: 20px; margin-bottom: 25px; display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <span style="display: block; color: #64748B; font-size: 0.85rem; text-transform: uppercase; font-weight: bold;">Mês de Referência</span>
                    <strong style="color: #1e293b; font-size: 1.2rem;">Maio / 2026</strong>
                    <small style="display: block; color: #ef4444; font-weight: bold; margin-top: 4px;">Vencimento: 15/05/2026</small>
                </div>
                <div style="text-align: right;">
                    <span style="display: block; color: #64748B; font-size: 0.85rem; font-weight: bold;">VALOR</span>
                    <strong style="color: #005088; font-size: 1.4rem;">R$ 245,90</strong>
                </div>
            </div>

            <p style="text-align: center; color: #121314; margin-bottom: 20px; font-size: 1.65rem;">Como prefere realizar o pagamento?</p>

            <div style="display: flex; flex-direction: column; gap: 16px;">
                <button class="botao-metodo" onclick="copiarPix()" style="display: flex; align-items: center; justify-content: space-between; padding: 20px; border: 2px solid #e2e8f0; border-radius: 16px; background: white; cursor: pointer; transition: 0.2s;">
                    <div style="text-align: left;">
                        <strong style="display: block; color: #1e293b; font-size: 1.1rem;">Copia e Cola PIX</strong>
                        <strong style=  "color: #000000;">Cole diretamente no app do seu banco</strong>
                    </div>
                    <div style="background: #f0f9ff; width: 45px; height: 45px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">⚡</div>
                </button>

                <button class="botao-metodo" onclick="baixarBoleto()" style="display: flex; align-items: center; justify-content: space-between; padding: 20px; border: 2px solid #e2e8f0; border-radius: 16px; background: white; cursor: pointer; transition: 0.2s;">
                    <div style="text-align: left;">
                        <strong style="display: block; color: #1e293b; font-size: 1.1rem;">Boleto Bancário</strong>
                        <strong style=  "color: #000000;">Vencimento em até 3 dias</strong>
                    </div>
                    <div style="background: #f8fafc; width: 45px; height: 45px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">📄</div>
                </button>
            </div>
            
            <p id="msg-sucesso" style="display: none; color: #16a34a; text-align: center; margin-top: 25px; font-weight: bold; padding: 10px; background: #f0fdf4; border-radius: 8px;">✅ Código PIX copiado!</p>
        </div>
    `;
    document.body.appendChild(modal);
}
function abrirTarifaSocial() {
    const mainContent = document.getElementById('conteudo-dinamico');

    mainContent.innerHTML = `
        <div class="fonte-ambar" style="max-width: 700px; margin: 30px auto; padding: 40px; background: white; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); border: 1px solid var(--cinza-borda);">
            <div style="text-align: center; margin-bottom: 30px;">
                <span style="background: #fff7ed; color: var(--laranja-ambar); padding: 8px 16px; border-radius: 20px; font-size: 0.8rem; font-weight: bold; letter-spacing: 1px;">BENEFÍCIO SOCIAL</span>
                <h2 style="color: var(--azul-ambar); margin: 15px 0 10px 0; font-size: 1.8rem;">Solicitar Tarifa Social</h2>
                <p style="color: var(--texto-secundario);">Preencha os dados do titular do benefício (CadÚnico).</p>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                <div>
                    <label style="display: block; font-weight: 600; margin-bottom: 8px; color: var(--texto-principal);">Número do NIS ou BPC *</label>
                    <input type="text" placeholder="000.00000.00-0" id="nis-beneficio" style="width: 100%; padding: 12px; border: 2px solid var(--cinza-borda); border-radius: 12px; font-size: 1rem; outline: none;" onfocus="this.style.borderColor='var(--azul-ambar)'">
                </div>
                <div>
                    <label style="display: block; font-weight: 600; margin-bottom: 8px; color: var(--texto-principal);">CPF do Beneficiário *</label>
                    <input type="text" placeholder="000.000.000-00" id="cpf-titular-beneficio" style="width: 100%; padding: 12px; border: 2px solid var(--cinza-borda); border-radius: 12px; font-size: 1rem; outline: none;" onfocus="this.style.borderColor='var(--azul-ambar)'">
                </div>

                <div style="grid-column: span 2;">
                    <label style="display: block; font-weight: 600; margin-bottom: 8px; color: var(--texto-principal);">Nome Completo do Beneficiário *</label>
                    <input type="text" placeholder="Como consta no cartão do benefício" id="nome-titular-beneficio" style="width: 100%; padding: 12px; border: 2px solid var(--cinza-borda); border-radius: 12px; font-size: 1rem; outline: none;" onfocus="this.style.borderColor='var(--azul-ambar)'">
                </div>

                <div>
                    <label style="display: block; font-weight: 600; margin-bottom: 8px; color: var(--texto-principal);">RG do Beneficiário *</label>
                    <input type="text" placeholder="Número do RG" id="rg-beneficio" style="width: 100%; padding: 12px; border: 2px solid var(--cinza-borda); border-radius: 12px; font-size: 1rem; outline: none;" onfocus="this.style.borderColor='var(--azul-ambar)'">
                </div>
                <div>
                    <label style="display: block; font-weight: 600; margin-bottom: 8px; color: var(--texto-principal);">Telefone de Contato *</label>
                    <input type="text" placeholder="(92) 00000-0000" id="tel-beneficio" style="width: 100%; padding: 12px; border: 2px solid var(--cinza-borda); border-radius: 12px; font-size: 1rem; outline: none;" onfocus="this.style.borderColor='var(--azul-ambar)'">
                </div>

                <div style="grid-column: span 2;">
                    <label style="display: block; font-weight: 600; margin-bottom: 8px; color: var(--texto-principal);">Grau de Parentesco *</label>
                    <select id="parentesco-beneficio" style="width: 100%; padding: 12px; border: 2px solid var(--cinza-borda); border-radius: 12px; font-size: 1rem; background: white; outline: none;" onfocus="this.style.borderColor='var(--azul-ambar)'">
                        <option value="">Selecione...</option>
                        <option value="Proprio">O Próprio</option>
                        <option value="Pai/Mae">Pai / Mãe</option>
                        <option value="Filho">Filho(a)</option>
                        <option value="Conjuge">Cônjuge</option>
                        <option value="Outros">Outros</option>
                    </select>
                </div>
            </div>

            <div style="margin-top: 25px; border: 2px dashed #cbd5e1; padding: 20px; border-radius: 12px; text-align: center; background: #f8fafc;">
                <p style="margin: 0 0 10px 0; font-size: 0.9rem; color: #64748b;"><strong>Anexar comprovante do benefício</strong> (Foto do cartão NIS ou BPC)</p>
                <input type="file" id="arquivo-nis" style="font-size: 0.85rem; color: var(--texto-secundario);">
            </div>

            <div style="display: flex; gap: 15px; margin-top: 30px;">
                <button onclick="carregarModoFacil()" style="flex: 1; padding: 16px; background: var(--cinza-fundo); color: var(--texto-secundario); border: none; border-radius: 12px; cursor: pointer; font-weight: bold;">
                    VOLTAR
                </button>
                <button onclick="validarETarefaSocial()" style="flex: 2; padding: 16px; background: var(--azul-ambar); color: white; border: none; border-radius: 12px; cursor: pointer; font-weight: bold; box-shadow: 0 4px 12px rgba(0, 80, 136, 0.2);">
                    SOLICITAR DESCONTO
                </button>
            </div>
        </div>
    `;
}

function validarETarefaSocial() {
    const nis = document.getElementById('nis-beneficio').value;
    const nome = document.getElementById('nome-titular-beneficio').value;
    const cpf = document.getElementById('cpf-titular-beneficio').value;

    if (nis.length < 5 || nome.length < 5 || cpf.length < 11) {
        // Usando o seu Modal de Alerta personalizado com o ⚠️
        mostrarAlertaAviso('Por favor, preencha todos os campos corretamente para prosseguir com a solicitação.');
        return;
    }

    // Se estiver tudo preenchido, mostra o modal de SUCESSO ✅
    mostrarFeedbackSucesso();
}
