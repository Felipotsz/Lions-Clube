// ===== GALERIA DE MOMENTOS =====
// Variáveis globais da galeria
let galleryCurrentPosition = 0;
let gallerySlidesPerView = 3;
let galleryTotalSlides = 0;
let galleryIsAnimating = false;
let galleryAutoSlideInterval;

function initGallery() {
    const gallerySlider = document.getElementById('gallerySlider');
    const galleryPrev = document.getElementById('galleryPrev');
    const galleryNext = document.getElementById('galleryNext');
    
    if (!gallerySlider || !galleryPrev || !galleryNext) return;
    
    // Verificar se os dados da galeria existem
    if (typeof galleryData === 'undefined' || !galleryData.moments) return;
    
    // Limpar o slider
    gallerySlider.innerHTML = '';
    
    // Criar slides com base nos dados
    galleryData.moments.forEach((moment) => {
        createGallerySlide(moment, gallerySlider);
    });
    
    // Inicializar o slider após criar os slides
    setTimeout(() => {
        setupGallerySlider();
    }, 100);
}

function createGallerySlide(moment, container) {
    const slide = document.createElement('div');
    slide.className = 'gallery-slide';
    slide.setAttribute('data-id', moment.id);
    
    // Verificar se tem link
    const linkUrl = moment.link || '#';
    const linkTarget = moment.link ? '_blank' : '_self';
    
    slide.innerHTML = `
        <a href="${linkUrl}" target="${linkTarget}" class="gallery-link">
            <img src="${moment.image}" alt="${moment.title}" loading="lazy">
            <div class="gallery-caption">
                <h4>${moment.title}</h4>
                <p>${moment.description}</p>
                ${moment.link ? '<span class="gallery-link-icon"><i class="fas fa-external-link-alt"></i> Ver mais</span>' : ''}
            </div>
        </a>
    `;
    
    container.appendChild(slide);
}

function setupGallerySlider() {
    const gallerySlider = document.getElementById('gallerySlider');
    const galleryPrev = document.getElementById('galleryPrev');
    const galleryNext = document.getElementById('galleryNext');
    
    if (!gallerySlider) return;
    
    const slides = gallerySlider.querySelectorAll('.gallery-slide');
    galleryTotalSlides = slides.length;
    
    if (galleryTotalSlides === 0) return;
    
    // Resetar posição
    galleryCurrentPosition = 0;
    
    // Calcular slides por view
    updateSlidesPerView();
    
    // Adicionar event listeners aos botões
    if (galleryPrev) {
        // Remover listeners antigos
        const newPrev = galleryPrev.cloneNode(true);
        galleryPrev.parentNode.replaceChild(newPrev, galleryPrev);
        newPrev.addEventListener('click', function(e) {
            e.preventDefault();
            prevSlide();
        });
    }
    
    if (galleryNext) {
        // Remover listeners antigos
        const newNext = galleryNext.cloneNode(true);
        galleryNext.parentNode.replaceChild(newNext, galleryNext);
        newNext.addEventListener('click', function(e) {
            e.preventDefault();
            nextSlide();
        });
    }
    
    // Atualizar posição inicial
    updateGalleryPosition(false);
    
    // Adicionar listener de resize
    window.addEventListener('resize', function() {
        clearTimeout(window.galleryResizeTimeout);
        window.galleryResizeTimeout = setTimeout(() => {
            updateSlidesPerView();
            updateGalleryPosition(false);
        }, 250);
    });
    
    // Iniciar autoplay
    startAutoPlay();
}

function updateSlidesPerView() {
    if (window.innerWidth <= 576) {
        gallerySlidesPerView = 1;
    } else if (window.innerWidth <= 992) {
        gallerySlidesPerView = 2;
    } else {
        gallerySlidesPerView = 3;
    }
}

function getSlideWidth() {
    const slides = document.querySelectorAll('.gallery-slide');
    if (slides.length === 0) return 0;
    const slideWidth = slides[0].offsetWidth;
    const gap = 30; // Gap do CSS
    return slideWidth + gap;
}

function getMaxPosition() {
    return Math.max(0, galleryTotalSlides - gallerySlidesPerView);
}

function updateGalleryPosition(animate = true) {
    const gallerySlider = document.getElementById('gallerySlider');
    if (!gallerySlider) return;
    
    const slideWidth = getSlideWidth();
    const translateX = -galleryCurrentPosition * slideWidth;
    
    if (animate) {
        gallerySlider.style.transition = 'transform 0.5s ease';
    } else {
        gallerySlider.style.transition = 'none';
    }
    
    gallerySlider.style.transform = `translateX(${translateX}px)`;
    
    // Atualizar estado dos botões
    updateButtons();
}

function updateButtons() {
    const galleryPrev = document.getElementById('galleryPrev');
    const galleryNext = document.getElementById('galleryNext');
    const maxPosition = getMaxPosition();
    
    if (galleryPrev) {
        galleryPrev.disabled = galleryCurrentPosition <= 0;
    }
    
    if (galleryNext) {
        galleryNext.disabled = galleryCurrentPosition >= maxPosition;
    }
}

function nextSlide() {
    if (galleryIsAnimating) return;
    
    const maxPosition = getMaxPosition();
    const newPosition = Math.min(galleryCurrentPosition + gallerySlidesPerView, maxPosition);
    
    if (newPosition !== galleryCurrentPosition) {
        galleryIsAnimating = true;
        galleryCurrentPosition = newPosition;
        updateGalleryPosition();
        
        setTimeout(() => {
            galleryIsAnimating = false;
        }, 500);
        
        // Reset autoplay timer
        resetAutoPlay();
    }
}

function prevSlide() {
    if (galleryIsAnimating) return;
    
    const newPosition = Math.max(galleryCurrentPosition - gallerySlidesPerView, 0);
    
    if (newPosition !== galleryCurrentPosition) {
        galleryIsAnimating = true;
        galleryCurrentPosition = newPosition;
        updateGalleryPosition();
        
        setTimeout(() => {
            galleryIsAnimating = false;
        }, 500);
        
        // Reset autoplay timer
        resetAutoPlay();
    }
}

function startAutoPlay() {
    stopAutoPlay();
    galleryAutoSlideInterval = setInterval(() => {
        const maxPosition = getMaxPosition();
        if (galleryCurrentPosition >= maxPosition) {
            galleryCurrentPosition = 0;
        } else {
            galleryCurrentPosition = Math.min(galleryCurrentPosition + gallerySlidesPerView, maxPosition);
        }
        updateGalleryPosition();
    }, 5000);
}

function stopAutoPlay() {
    if (galleryAutoSlideInterval) {
        clearInterval(galleryAutoSlideInterval);
    }
}

function resetAutoPlay() {
    stopAutoPlay();
    setTimeout(startAutoPlay, 5000);
}

// ===== TIMELINE ANIMATION =====
function initTimelineAnimation() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const progressBar = document.getElementById('timelineProgress');
    
    if (timelineItems.length === 0) return;
    
    function checkTimelineVisibility() {
        const windowHeight = window.innerHeight;
        let visibleItemsCount = 0;
        
        timelineItems.forEach((item, index) => {
            const rect = item.getBoundingClientRect();
            const isVisible = rect.top < windowHeight - 100 && rect.bottom > 100;
            
            if (isVisible) {
                item.classList.add('animated');
                visibleItemsCount = index + 1;
            }
        });
        
        // Atualizar barra de progresso
        if (progressBar) {
            const progress = (visibleItemsCount / timelineItems.length) * 100;
            progressBar.style.height = progress + '%';
        }
    }
    
    // Verificar na rolagem
    window.addEventListener('scroll', checkTimelineVisibility);
    
    // Verificar no carregamento
    checkTimelineVisibility();
}

// ===== RECONHECIMENTOS (FLIP CARDS) =====
function initRecognitionCards() {
    const flipButtons = document.querySelectorAll('.card-flip-btn');
    
    flipButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const card = this.closest('.recognition-card');
            if (card) {
                card.classList.toggle('flipped');
                
                // Mudar texto do botão quando virar
                if (card.classList.contains('flipped')) {
                    this.innerHTML = '<i class="fas fa-exchange-alt"></i> Voltar';
                } else {
                    this.innerHTML = '<i class="fas fa-exchange-alt"></i> Ver detalhes';
                }
            }
        });
    });
    
    // Botões de ação no verso
    const actionButtons = document.querySelectorAll('.card-action-btn');
    actionButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            alert('Funcionalidade em desenvolvimento: Visualização do documento oficial.');
        });
    });
}

// ===== FILTROS DE RECONHECIMENTOS =====
function initFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const recognitionCards = document.querySelectorAll('.recognition-card');
    
    if (filterButtons.length === 0 || recognitionCards.length === 0) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover classe active de todos os botões
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Adicionar classe active ao botão clicado
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            recognitionCards.forEach(card => {
                if (filterValue === 'all') {
                    card.style.display = 'block';
                } else {
                    const cardCategory = card.getAttribute('data-category');
                    card.style.display = cardCategory === filterValue ? 'block' : 'none';
                }
                
                // Resetar flip quando filtrar
                card.classList.remove('flipped');
                const flipBtn = card.querySelector('.card-flip-btn');
                if (flipBtn) {
                    flipBtn.innerHTML = '<i class="fas fa-exchange-alt"></i> Ver detalhes';
                }
            });
        });
    });
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar galeria
    initGallery();
    
    // Inicializar outras funcionalidades
    initTimelineAnimation();
    initRecognitionCards();
    initFilterButtons();
});

// Adicionar estilos CSS necessários
function addGalleryStyles() {
    if (!document.querySelector('#gallery-styles')) {
        const style = document.createElement('style');
        style.id = 'gallery-styles';
        style.textContent = `
            .gallery-link {
                text-decoration: none;
                display: block;
                color: inherit;
            }
            
            .gallery-link-icon {
                display: inline-block;
                margin-top: 8px;
                font-size: 0.85rem;
                color: var(--secondary);
                font-weight: 600;
            }
            
            .gallery-link-icon i {
                margin-right: 4px;
            }
            
            .gallery-slide:hover .gallery-link-icon {
                text-decoration: underline;
            }
            
            .gallery-nav:disabled {
                opacity: 0.3;
                cursor: not-allowed;
                pointer-events: none;
            }
            
            .gallery-nav:disabled:hover {
                background-color: var(--surface);
                color: var(--primary);
                transform: translateY(-50%);
            }
        `;
        document.head.appendChild(style);
    }
}

// Chamar a função de estilos
addGalleryStyles();