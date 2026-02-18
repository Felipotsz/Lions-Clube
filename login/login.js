// login.js atualizado
// Elementos do DOM
let interesseForm;
let submitBtn;
let formMessages;
let modalPopup;

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM carregado - inicializando página Envolva-se...');
    
    // Elementos principais
    interesseForm = document.getElementById('interesse-form');
    submitBtn = document.getElementById('submit-btn');
    formMessages = document.getElementById('form-messages');
    
    // Criar modal popup
    criarModalPopup();
    
    // Verificar se os elementos existem
    if (!interesseForm) {
        console.error('ERRO: Formulário não encontrado!');
        return;
    }
    
    if (!submitBtn) {
        console.error('ERRO: Botão de submit não encontrado!');
        return;
    }
    
    // Inicializar componentes
    inicializarMascaraTelefone();
    inicializarValidacaoFormulario();
    inicializarCheckboxes();
    inicializarMensagens();
    atualizarAnoRodape();
    
    console.log('Inicialização concluída com sucesso!');
});

// ===== FUNÇÃO PARA CRIAR MODAL POPUP =====
function criarModalPopup() {
    // Verificar se já existe
    if (document.getElementById('modal-popup')) return;
    
    // Criar estrutura do modal
    const modalHTML = `
        <div id="modal-popup" class="modal-popup">
            <div class="modal-content">
                <div class="modal-header">
                    <h3 id="modal-title"></h3>
                    <button class="modal-close" onclick="fecharModal()">&times;</button>
                </div>
                <div class="modal-body">
                    <div id="modal-icon" class="modal-icon"></div>
                    <p id="modal-message"></p>
                </div>
                <div class="modal-footer">
                    <button class="btn modal-btn" onclick="fecharModal()">OK</button>
                </div>
            </div>
        </div>
    `;
    
    // Adicionar ao body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    modalPopup = document.getElementById('modal-popup');
}

// ===== FUNÇÕES DO MODAL =====
function mostrarModal(tipo, titulo, mensagem) {
    if (!modalPopup) criarModalPopup();
    
    const modal = modalPopup;
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');
    const modalIcon = document.getElementById('modal-icon');
    
    // Configurar cores e ícone baseado no tipo
    modal.className = 'modal-popup';
    modal.classList.add(tipo === 'success' ? 'modal-success' : 'modal-error');
    
    modalTitle.textContent = titulo;
    modalMessage.textContent = mensagem;
    
    // Adicionar ícone
    if (tipo === 'success') {
        modalIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
    } else {
        modalIcon.innerHTML = '<i class="fas fa-exclamation-circle"></i>';
    }
    
    // Mostrar modal
    modal.style.display = 'flex';
    
    // Fechar ao clicar fora
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            fecharModal();
        }
    });
}

window.fecharModal = function() {
    if (modalPopup) {
        modalPopup.style.display = 'none';
    }
};

// ===== FUNÇÕES DOS CHECKBOXES =====
function inicializarCheckboxes() {
    // Checkboxes das opções de envolvimento
    document.querySelectorAll('.option-checkbox').forEach(label => {
        const checkbox = label.querySelector('input[type="checkbox"]');
        if (checkbox) {
            // Estado inicial
            if (checkbox.checked) {
                label.classList.add('checked');
            }
            
            // Evento de mudança
            checkbox.addEventListener('change', function() {
                if (this.checked) {
                    label.classList.add('checked');
                } else {
                    label.classList.remove('checked');
                }
            });
        }
    });
    
    // Checkbox da newsletter
    const newsletterWrapper = document.querySelector('.checkbox-wrapper.newsletter');
    const newsletterCheckbox = document.getElementById('newsletter');
    
    if (newsletterWrapper && newsletterCheckbox) {
        // Estado inicial
        if (newsletterCheckbox.checked) {
            newsletterWrapper.classList.add('checked');
        }
        
        // Evento de mudança
        newsletterCheckbox.addEventListener('change', function() {
            if (this.checked) {
                newsletterWrapper.classList.add('checked');
            } else {
                newsletterWrapper.classList.remove('checked');
            }
        });
    }
}

// ===== FUNÇÃO DE MÁSCARA DE TELEFONE =====
function inicializarMascaraTelefone() {
    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function(e) {
            let valor = e.target.value.replace(/\D/g, '');
            
            if (valor.length > 11) {
                valor = valor.slice(0, 11);
            }
            
            if (valor.length <= 10) {
                // Telefone fixo: (XX) XXXX-XXXX
                valor = valor.replace(/^(\d{2})(\d)/g, '($1) $2');
                valor = valor.replace(/(\d{4})(\d)/, '$1-$2');
            } else {
                // Celular: (XX) XXXXX-XXXX
                valor = valor.replace(/^(\d{2})(\d)/g, '($1) $2');
                valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
            }
            
            e.target.value = valor;
        });
        
        // Validar ao sair do campo
        telefoneInput.addEventListener('blur', function() {
            validarCampo(this);
        });
    }
}

// ===== FUNÇÕES DE VALIDAÇÃO =====
function inicializarValidacaoFormulario() {
    // Validação em tempo real para campos de texto
    const campos = ['nome', 'email', 'telefone'];
    campos.forEach(campoId => {
        const campo = document.getElementById(campoId);
        if (campo) {
            campo.addEventListener('blur', function() {
                validarCampo(this);
            });
            
            campo.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validarCampo(this);
                }
            });
        }
    });
    
    // Submissão do formulário
    interesseForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Remover mensagens antigas
        removerMensagens();
        
        // Validar todos os campos
        if (!validarFormulario()) {
            // Scroll para o primeiro erro
            const primeiroErro = document.querySelector('.error');
            if (primeiroErro) {
                primeiroErro.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }
        
        // Coletar e enviar dados
        const dados = coletarDadosFormulario();
        enviarFormulario(dados);
    });
}

function validarCampo(campo) {
    if (!campo) return true;
    
    const id = campo.id;
    const valor = campo.value.trim();
    const errorDiv = campo.parentNode.querySelector('.form-field-error');
    
    // Remover erro anterior
    campo.classList.remove('error');
    if (errorDiv) errorDiv.textContent = '';
    
    // Validar campo obrigatório
    if (campo.hasAttribute('required') && !valor) {
        campo.classList.add('error');
        if (errorDiv) errorDiv.textContent = 'Este campo é obrigatório';
        return false;
    }
    
    // Validar email
    if (id === 'email' && valor && !validarEmail(valor)) {
        campo.classList.add('error');
        if (errorDiv) errorDiv.textContent = 'E-mail inválido (exemplo: nome@email.com)';
        return false;
    }
    
    // Validar telefone
    if (id === 'telefone' && valor) {
        const tel = valor.replace(/\D/g, '');
        if (tel.length < 10 || tel.length > 11) {
            campo.classList.add('error');
            if (errorDiv) errorDiv.textContent = 'Telefone deve ter 10 ou 11 dígitos';
            return false;
        }
    }
    
    // Validar nome (mínimo 3 caracteres)
    if (id === 'nome' && valor && valor.length < 3) {
        campo.classList.add('error');
        if (errorDiv) errorDiv.textContent = 'Nome deve ter pelo menos 3 caracteres';
        return false;
    }
    
    return true;
}

function validarFormulario() {
    let valido = true;
    
    // Validar campos obrigatórios
    const campos = ['nome', 'email', 'telefone'];
    campos.forEach(campoId => {
        const campo = document.getElementById(campoId);
        if (!validarCampo(campo)) {
            valido = false;
        }
    });
    
    // Validar checkboxes de envolvimento
    const opcoes = document.querySelectorAll('input[name="envolvimento"]:checked');
    const errorMsgDiv = document.querySelector('.checkbox-error-message');
    
    if (opcoes.length === 0) {
        // Destacar as opções
        document.querySelectorAll('.option-checkbox').forEach(opt => {
            opt.classList.add('error');
        });
        
        // Adicionar mensagem de erro
        if (errorMsgDiv) {
            errorMsgDiv.textContent = 'Selecione pelo menos uma forma de envolvimento';
            errorMsgDiv.style.display = 'block';
        }
        
        valido = false;
    } else {
        document.querySelectorAll('.option-checkbox').forEach(opt => {
            opt.classList.remove('error');
        });
        
        if (errorMsgDiv) {
            errorMsgDiv.textContent = '';
            errorMsgDiv.style.display = 'none';
        }
    }
    
    return valido;
}

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ===== FUNÇÕES DE COLETA E ENVIO =====
function coletarDadosFormulario() {
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim() || 'Não informada';
    const newsletter = document.getElementById('newsletter').checked;
    
    const envolvimento = Array.from(document.querySelectorAll('input[name="envolvimento"]:checked'))
        .map(opt => opt.value);
    
    // Mapear valores para textos legíveis
    const mapEnvolvimento = {
        'membro': 'Tornar-se membro do Lions',
        'voluntario': 'Ser voluntário em eventos',
        'doacao': 'Fazer doações',
        'parceiro': 'Tornar-se parceiro comercial',
        'eventos': 'Participar de eventos'
    };
    
    const envolvimentoTextos = envolvimento.map(val => mapEnvolvimento[val] || val).join(', ');
    
    return {
        nome,
        email,
        telefone,
        envolvimento: envolvimentoTextos,
        mensagem,
        newsletter: newsletter ? 'Sim, desejo receber informações' : 'Não, obrigado',
        data: new Date().toLocaleString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    };
}

function enviarFormulario(dados) {
    // Mostrar loading
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    // Usar FormSubmit.co (gratuito)
    const formData = new FormData();
    formData.append('nome', dados.nome);
    formData.append('email', dados.email);
    formData.append('telefone', dados.telefone);
    formData.append('envolvimento', dados.envolvimento);
    formData.append('mensagem', dados.mensagem);
    formData.append('newsletter', dados.newsletter);
    formData.append('_subject', '🤝 Novo interesse - Lions Clube Tatuí');
    formData.append('_template', 'table');
    
    // Enviar para o FormSubmit
    fetch('https://formsubmit.co/ajax/secretaria@lionsclubedetatui.org.br', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Salvar no localStorage
            salvarNoLocalStorage(dados);
            
            // Mostrar modal de sucesso
            mostrarModal(
                'success',
                'Formulário Enviado com Sucesso!',
                'Obrigado pelo seu interesse! Em breve entraremos em contato.'
            );
            
            // Resetar formulário
            resetarFormulario();
        } else {
            throw new Error('Erro no envio');
        }
    })
    .catch(error => {
        console.error('Erro:', error);
        
        // Fallback: salvar no localStorage e mostrar contato
        salvarNoLocalStorage(dados);
        
        mostrarModal(
            'error',
            'Erro no Envio',
            'Não foi possível enviar o formulário. Por favor, entre em contato por WhatsApp.'
        );
    })
    .finally(() => {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    });
}

function construirCorpoEmail(dados) {
    return `Prezada Equipe do Lions Clube de Tatuí,

Recebi o formulário de interesse e gostaria de me envolver com o clube.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 DADOS PESSOAIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 Nome: ${dados.nome}
📧 E-mail: ${dados.email}
📞 Telefone: ${dados.telefone}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎯 INTERESSE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Formas de envolvimento: ${dados.envolvimento}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💬 MENSAGEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${dados.mensagem}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⚙️ PREFERÊNCIAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📬 Receber newsletter: ${dados.newsletter}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📅 INFORMAÇÕES ADICIONAIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Data de envio: ${dados.data}
Origem: Formulário "Envolva-se" - Site Oficial

--
Esta mensagem foi enviada através do formulário "Envolva-se" do site do Lions Clube de Tatuí.
Por favor, entre em contato com ${dados.nome} o mais breve possível.`;
}

// ===== FUNÇÕES DE RESET =====
function resetarFormulario() {
    // Resetar formulário
    interesseForm.reset();
    
    // Resetar estados dos checkboxes
    document.querySelectorAll('.option-checkbox, .checkbox-wrapper.newsletter').forEach(label => {
        label.classList.remove('checked', 'error');
    });
    
    // Limpar mensagens de erro
    document.querySelectorAll('.form-field-error').forEach(el => {
        el.textContent = '';
    });
    
    // Limpar erro dos checkboxes
    const errorMsgDiv = document.querySelector('.checkbox-error-message');
    if (errorMsgDiv) {
        errorMsgDiv.textContent = '';
        errorMsgDiv.style.display = 'none';
    }
}

// ===== FUNÇÕES DE MENSAGENS =====
function inicializarMensagens() {
    // Garantir que o container de mensagens existe
    if (!formMessages) {
        const container = document.createElement('div');
        container.id = 'form-messages';
        container.className = 'form-messages-container';
        
        const form = document.getElementById('interesse-form');
        if (form) {
            form.appendChild(container);
            formMessages = container;
        }
    }
}

function removerMensagens() {
    if (formMessages) {
        formMessages.innerHTML = '';
    }
    
    document.querySelectorAll('.form-field-error').forEach(el => {
        el.textContent = '';
    });
    
    document.querySelectorAll('.error').forEach(el => {
        el.classList.remove('error');
    });
    
    const checkboxError = document.querySelector('.checkbox-error-message');
    if (checkboxError) {
        checkboxError.textContent = '';
        checkboxError.style.display = 'none';
    }
}

// ===== FUNÇÃO DE BACKUP LOCAL =====
function salvarNoLocalStorage(dados) {
    try {
        // Buscar envios existentes
        const envios = JSON.parse(localStorage.getItem('lions_envolvimentos') || '[]');
        
        // Adicionar novo envio
        envios.push({
            ...dados,
            id: Date.now(),
            timestamp: new Date().toISOString(),
            status: 'pendente'
        });
        
        // Manter apenas os últimos 100 registros
        if (envios.length > 100) {
            envios.splice(0, envios.length - 100);
        }
        
        // Salvar
        localStorage.setItem('lions_envolvimentos', JSON.stringify(envios));
        console.log('✅ Dados salvos no localStorage como backup');
        
    } catch (error) {
        console.warn('⚠️ Erro ao salvar:', error);
    }
}

// ===== FUNÇÃO DE UTILIDADE =====
function atualizarAnoRodape() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ===== FUNÇÃO GLOBAL PARA FECHAR MENSAGENS =====
window.fecharMensagem = function(elemento) {
    if (elemento && elemento.parentNode) {
        elemento.parentNode.remove();
    }
};