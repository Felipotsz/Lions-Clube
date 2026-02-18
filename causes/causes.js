// Função para inicializar carrossel
function initCarousel() {
    const carousels = document.querySelectorAll('.carousel');
    
    carousels.forEach(carousel => {
        // Evitar inicializar múltiplas vezes o mesmo carrossel
        if (carousel.hasAttribute('data-initialized')) return;
        carousel.setAttribute('data-initialized', 'true');
        
        const track = carousel.querySelector('.carousel-track');
        const slides = carousel.querySelectorAll('.carousel-slide');
        const prevBtn = carousel.querySelector('.carousel-btn.prev');
        const nextBtn = carousel.querySelector('.carousel-btn.next');
        
        if (!track || slides.length === 0) return;
        
        // Criar contador
        const counter = document.createElement('div');
        counter.className = 'carousel-counter';
        counter.innerHTML = '<span class="current-slide">1</span><span>/</span><span class="total-slides"></span>';
        carousel.appendChild(counter);
        
        const currentSlideElement = counter.querySelector('.current-slide');
        const totalSlidesElement = counter.querySelector('.total-slides');
        
        // Estado
        let currentIndex = 0;
        let autoPlayTimer = null;
        const AUTO_PLAY_DELAY = 5000; // 5 segundos
        
        // Atualizar contador total
        totalSlidesElement.textContent = slides.length;
        
        // Função para detectar orientação da imagem
        function detectImageOrientation(img) {
            if (!img.complete) {
                img.addEventListener('load', function() {
                    applyOrientationClass(this);
                });
                return;
            }
            applyOrientationClass(img);
        }
        
        // Aplicar classe baseada na orientação
        function applyOrientationClass(img) {
            img.classList.remove('landscape', 'portrait');
            
            if (img.naturalWidth > img.naturalHeight) {
                img.classList.add('landscape');
            } else if (img.naturalHeight > img.naturalWidth) {
                img.classList.add('portrait');
            } else {
                img.classList.add('landscape');
            }
        }
        
        // Ajustar imagens
        slides.forEach(slide => {
            const img = slide.querySelector('img');
            if (img) {
                detectImageOrientation(img);
            }
        });
        
        // Mostrar slide específico
        function showSlide(index) {
            if (index < 0) index = slides.length - 1;
            if (index >= slides.length) index = 0;
            
            currentIndex = index;
            
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            currentSlideElement.textContent = currentIndex + 1;
            
            resetAutoPlay();
        }
        
        // Próximo slide
        function showNextSlide() {
            showSlide(currentIndex + 1);
        }
        
        // Slide anterior
        function showPrevSlide() {
            showSlide(currentIndex - 1);
        }
        
        // Iniciar auto-play
        function startAutoPlay() {
            if (autoPlayTimer) clearInterval(autoPlayTimer);
            autoPlayTimer = setInterval(showNextSlide, AUTO_PLAY_DELAY);
        }
        
        // Pausar auto-play
        function pauseAutoPlay() {
            if (autoPlayTimer) {
                clearInterval(autoPlayTimer);
                autoPlayTimer = null;
            }
        }
        
        // Resetar auto-play
        function resetAutoPlay() {
            pauseAutoPlay();
            startAutoPlay();
        }
        
        // Configurar eventos
        if (prevBtn) prevBtn.addEventListener('click', showPrevSlide);
        if (nextBtn) nextBtn.addEventListener('click', showNextSlide);
        
        carousel.addEventListener('mouseenter', pauseAutoPlay);
        carousel.addEventListener('mouseleave', startAutoPlay);
        
        // Swipe para mobile
        let startX = 0;
        carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            pauseAutoPlay();
        }, { passive: true });
        
        carousel.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    showNextSlide();
                } else {
                    showPrevSlide();
                }
            }
            setTimeout(startAutoPlay, 1000);
        }, { passive: true });
        
        // Iniciar auto-play
        startAutoPlay();
    });
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    initCarousel();
});

document.addEventListener('DOMContentLoaded', function() {
    initCauseActions();
});

function initCauseActions() {
    // Detectar qual página de causa está sendo acessada
    const causePage = getCurrentCausePage();
    if (!causePage) return;
    
    // Obter dados da página
    const pageData = getCauseActions(causePage);
    if (!pageData || !pageData.actions || pageData.actions.length === 0) return;
    
    // Inicializar as ações
    initActions(pageData.actions);
}

// Detectar qual página de causa está sendo acessada
function getCurrentCausePage() {
    const path = window.location.pathname;
    const filename = path.split('/').pop();
    
    if (filename.includes('child-cancer')) return 'child-cancer';
    if (filename.includes('diabetes')) return 'diabetes';
    if (filename.includes('help-after-disasters')) return 'help-after-disasters';
    if (filename.includes('environment')) return 'environment';
    if (filename.includes('humanitarian-efforts')) return 'humanitarian-efforts';
    if (filename.includes('hunger')) return 'hunger';
    if (filename.includes('vision')) return 'vision';
    if (filename.includes('youth')) return 'youth';
    
    return null;
}

// Inicializar ações
function initActions(actions) {
    const activitiesList = document.querySelector('.activities-list');
    if (!activitiesList) return;
    
    activitiesList.innerHTML = '';
    
    // Criar a primeira ação
    createAction(actions[0], activitiesList);
    
    // Se houver mais ações, criar container para as demais e adicionar botão "Ver Mais"
    if (actions.length > 1) {
        // Criar container para ações adicionais
        const moreActionsContainer = document.createElement('div');
        moreActionsContainer.className = 'more-actions-container';
        moreActionsContainer.style.display = 'none';
        activitiesList.appendChild(moreActionsContainer);
        
        // Adicionar as demais ações ao container (do índice 1 em diante)
        for (let i = 1; i < actions.length; i++) {
            createAction(actions[i], moreActionsContainer);
        }
        
        // Adicionar botão "Ver Mais"
        addViewMoreButton(actions, activitiesList, moreActionsContainer);
    }
    
    // Inicializar carrosséis
    setTimeout(() => {
        if (typeof initCarousel === 'function') {
            initCarousel();
        }
    }, 100);
}

// Criar uma ação
function createAction(action, container) {
    const actionItem = document.createElement('div');
    actionItem.className = 'activity-item';
    actionItem.setAttribute('data-id', action.id);
    
    // Criar HTML dos slides do carrossel
    const slidesHTML = action.images.map(image => `
        <div class="carousel-slide">
            <img src="${image}" alt="${action.title}" loading="lazy">
        </div>
    `).join('');
    
    // Criar HTML da descrição (array de parágrafos)
    const descriptionHTML = action.description.map(paragraph => `
        <p>${paragraph}</p>
    `).join('');
    
    actionItem.innerHTML = `
        <div class="activity-image">
            <div class="carousel">
                <div class="carousel-track">
                    ${slidesHTML}
                </div>
                <button class="carousel-btn prev" aria-label="Imagem anterior">
                    <i class="fas fa-chevron-left"></i>
                </button>
                <button class="carousel-btn next" aria-label="Próxima imagem">
                    <i class="fas fa-chevron-right"></i>
                </button>
            </div>
            <div class="activity-date-badge">
                <span class="badge-day">${action.day}</span>
                <span class="badge-month">${action.month}</span>
            </div>
        </div>
        <div class="activity-content">
            <div class="activity-header">
                <h3>${action.title}</h3>
                <div class="activity-datetime">
                    <i class="far fa-calendar-alt"></i>
                    <span class="date-text">${action.date}</span>
                    <i class="fas fa-map-marker-alt"></i>
                    <span class="location-text">${action.location}</span>
                </div>
            </div>
            <div class="activity-description">
                ${descriptionHTML}
            </div>
            <div class="activity-actions">
                <a href="${action.link}" class="btn-know-more">
                    Saber mais sobre esta ação
                    <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    `;
    
    container.appendChild(actionItem);
}

// Adicionar botão "Ver Mais"
function addViewMoreButton(allActions, container, moreActionsContainer) {
    const viewMoreContainer = document.createElement('div');
    viewMoreContainer.className = 'view-more-container';
    viewMoreContainer.style.textAlign = 'center';
    viewMoreContainer.style.marginTop = '40px';
    viewMoreContainer.style.marginBottom = '20px';
    
    const remainingCount = allActions.length - 1;
    
    const viewMoreBtn = document.createElement('a');
    viewMoreBtn.href = '#';
    viewMoreBtn.className = 'btn btn-outline view-more-btn';
    viewMoreBtn.innerHTML = `Ver mais ações (${remainingCount} restantes) <i class="fas fa-arrow-down"></i>`;
    
    viewMoreBtn.addEventListener('click', function(e) {
        e.preventDefault();
        loadMoreActions(this, moreActionsContainer, allActions.length - 1);
    });
    
    viewMoreContainer.appendChild(viewMoreBtn);
    container.parentNode.appendChild(viewMoreContainer);
}

// Carregar mais ações (mostrar o container)
function loadMoreActions(btnElement, moreActionsContainer, totalRemaining) {
    // Mostrar o container com as ações adicionais
    moreActionsContainer.style.display = 'block';
    
    // Adicionar animação aos itens
    const additionalItems = moreActionsContainer.querySelectorAll('.activity-item');
    additionalItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.animation = 'slideInLeft 0.8s ease forwards';
        item.style.animationDelay = `${index * 0.15}s`;
    });
    
    // Remover o botão
    const viewMoreContainer = document.querySelector('.view-more-container');
    if (viewMoreContainer) {
        viewMoreContainer.remove();
    }
    
    // Inicializar carrosséis das novas ações
    setTimeout(() => {
        if (typeof initCarousel === 'function') {
            initCarousel();
        }
    }, 500);
}