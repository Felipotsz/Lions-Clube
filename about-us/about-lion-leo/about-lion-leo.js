// Controle das abas (para Leos e Lions)
const initializeTabs = () => {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    // Função para ativar uma aba específica
    const activateTab = (btn) => {
        const tabId = btn.getAttribute('data-tab');
        
        // Remover classe active de todos os botões e painéis
        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanes.forEach(p => p.classList.remove('active'));
        
        // Adicionar classe active ao botão clicado
        btn.classList.add('active');
        
        // Encontrar o painel correspondente
        let targetPane = null;
        
        // Tentar todas as combinações possíveis de ID
        const possibleIds = [
            tabId,
            tabId.includes('-tab') ? tabId : `${tabId}-tab`,
            tabId.replace('-tab', '')
        ];
    };
    
    // Adicionar event listeners às abas
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            activateTab(this);
        });
    });
    
    // Verificar se há abas ativas e garantir que a primeira esteja ativa
    const activeTabs = document.querySelectorAll('.tab-btn.active');
    if (activeTabs.length === 0 && tabBtns.length > 0) {
        // Ativar primeira aba
        activateTab(tabBtns[0]);
    }    
};

// Inicializar tudo quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    
    // Inicializar abas
    initializeTabs();
    
    // Inicializar FAQ (com um pequeno atraso para garantir que o DOM esteja pronto)
    setTimeout(() => {
        initializeFAQ();
    }, 100);
    
    // Adicionar animação suave para as transições (sem conflitar com o CSS)
    const style = document.createElement('style');
    style.textContent = `
        .tab-pane {
            transition: opacity 0.3s ease, transform 0.3s ease;
        }
        .tab-pane:not(.active) {
            display: none;
        }
        .tab-pane.active {
            display: block;
            animation: fadeIn 0.3s ease;
        }
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
    
});

// Para compatibilidade com navegadores mais antigos
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        initializeTabs();
        initializeFAQ();
    });
} else {
    // Garantir que o DOM já está carregado
    setTimeout(() => {
        initializeTabs();
        initializeFAQ();
    }, 100);
}