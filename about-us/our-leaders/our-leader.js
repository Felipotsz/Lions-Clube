// Funcionalidades completas da página "Nossos Líderes"

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todas as funcionalidades
    initCurrentDirector();
    initBoardCarousel();
    initGovernorsCards();
    initDirectorsTimeline();
    initAnimationOnScroll();
});

const leadersData = {
    // Diretor Atual
    currentDirector: {
        id: 1,
        name: 'CL Ademir Polis',
        title: 'Presidente Atual',
        mandate: '2025-2026',
        since: '2010',
        education: 'Administração',
        photo: '../../src/img/ademir-polis.jpeg',
        description: [
            'O presidente atual do Lions Clube de Tatuí tem se destacado por sua liderança visionária e compromisso com os valores de serviço à comunidade. Sob sua direção, temos ampliado nosso impacto social e fortalecido parcerias importantes para o desenvolvimento de projetos humanitários em nossa região.',
            'Com anos de experiência em trabalho voluntário e uma paixão genuína por servir ao próximo, nosso diretor guia a equipe com sabedoria, inspirando todos os membros a darem o seu melhor em cada iniciativa desenvolvida pelo clube.'
        ],
        quote: '"Frase inspiradora do atual diretor do Lions Clube de Tatuí que representa nossa missão e valores."'
    },

    boardMembers: [
        // ===== MEMBROS MAIS RECENTES (IDs MAIORES) =====
        {
            id: 15,
            name: 'CL Francisco Pereira',
            role: 'Diretor do Banco de Cadeira de Rodas',
            description: 'Gerencia o programa de empréstimo de cadeiras de rodas do clube.',
            photo: '../../src/img/francisco-pereira.jpeg',
            email: 'bancocadeiras@lionsclubetatui.org.br',
            phone: '+5515999999999'
        },
        {
            id: 14,
            name: 'MJF Antonio Arlindo Lisboa',
            role: 'Presidente da Comissão de Civismo',
            description: 'Promove atividades cívicas e patrióticas do clube.',
            photo: '../../src/img/antonio-arlindo-lisboa.jpeg',
            email: 'civismo@lionsclubetatui.org.br',
            phone: '+5515999999999'
        },
        {
            id: 13,
            name: 'MJF Isabel Olivia Cresciulo Pereira',
            role: 'Presidente do Clube de Mães Vera Peixoto',
            description: 'Lidera as atividades do Clube de Mães vinculado ao Lions Clube.',
            photo: '../../src/img/isabel-olivia-cresciulo-pereira.jpeg',
            email: 'clube.maes@lionsclubetatui.org.br',
            phone: '+5515999999999'
        },
        {
            id: 12,
            name: 'CL Sandra Maria Giorno Dantas',
            role: 'Presidente da Comissão do Banco de Sangue',
            description: 'Coordena campanhas e atividades relacionadas à doação de sangue.',
            photo: '../../src/img/sandra-maria-giorno-dantas.jpeg',
            email: 'bancosangue@lionsclubetatui.org.br',
            phone: '+5515999999999'
        },
        {
            id: 11,
            name: 'MJF Mario Celestino Peixoto',
            role: 'Presidente da Comissão de Patrimônio',
            description: 'Responsável pela gestão e conservação do patrimônio do clube.',
            photo: '../../src/img/mario-celestino-peixoto.jpeg',
            email: 'patrimonio@lionsclubetatui.org.br',
            phone: '+5515999999999'
        },
        {
            id: 10,
            name: 'CL Marcelo Coelho',
            role: 'Presidente da Comissão de Meio Ambiente',
            description: 'Coordena projetos ambientais e iniciativas de sustentabilidade do clube.',
            photo: '../../src/img/marcelo-coelho.jpeg',
            email: 'meio.ambiente@lionsclubetatui.org.br',
            phone: '+5515999999999'
        },
        {
            id: 9,
            name: 'PMJF Marisa de Campos Bueno de Almeida',
            role: 'Presidente da Comissão de Eventos',
            description: 'Organiza e supervisiona eventos sociais e beneficentes do clube.',
            photo: '../../src/img/marisa-de-campos-bueno-de-almeida.jpeg',
            email: 'eventos@lionsclubetatui.org.br',
            phone: '+5515999999999'
        },
        {
            id: 8,
            name: 'MJF Luis Fernando de Oliveira',
            role: 'Diretor Social',
            description: 'Planeja, organiza e supervisiona a execução dos projetos sociais e eventos beneficentes do clube.',
            photo: '../../src/img/luis-fernando-de-oliveira.jpeg',
            email: 'social@lionsclubetatui.org.br',
            phone: '+5515999999999'
        },
        {
            id: 7,
            name: 'CL Adauto Pereira Sobrinho',
            role: 'Tesoureiro',
            description: 'Oferece orientação estratégica e aconselhamento baseado em experiência, contribuindo para o crescimento e desenvolvimento do clube.',
            photo: '../../src/img/adauto-pereira-sobrinho.jpeg',
            email: 'tesoureiro@lionsclubetatui.org.br',
            phone: '+5515999999999'
        },
        {
            id: 6,
            name: 'CL Jeferson Nedelciu',
            role: 'Secretário e 3º Vice-Presidente',
            description: 'Gerencia as finanças do clube, controlando receitas e despesas, garantindo a sustentabilidade dos projetos sociais.',
            photo: 'https://media.licdn.com/dms/image/v2/D4D03AQFt7q5JzOjFCA/profile-displayphoto-scale_200_200/B4DZoxm0vZG8AY-/0/1761768856175?e=2147483647&v=beta&t=7xoJAypqhvUhnSZmo2YW19HVKV9XsCVTbzUoXu1xuho',
            email: 'secretario@lionsclubetatui.org.br',
            phone: '+5515999999999'
        },
        {
            id: 5,
            name: 'CL Justino Faustino Neto',
            role: '2º Vice-Presidente',
            description: 'Responsável pela documentação, atas de reuniões e comunicação interna, mantendo a organização e transparência do clube.',
            photo: '../../src/img/justino-faustino-neto.jpeg',
            email: 'secretario@lionsclubetatui.org.br',
            phone: '+5515999999999'
        },
        {
            id: 4,
            name: 'MJF Altair Benedito Vieira',
            role: 'Vice-Presidente',
            description: 'Auxilia o presidente em suas funções e assume suas responsabilidades quando necessário, garantindo a continuidade das ações.',
            photo: '../../src/img/altair-benedito-vieira.jpeg',
            email: 'vicepresidente@lionsclubetatui.org.br',
            phone: '+5515999999999'
        },
        {
            id: 3,
            name: 'CL Ademir Polis',
            role: 'Presidente',
            description: 'Lidera a diretoria e representa o clube, coordenando todas as atividades e projetos em prol da comunidade de Tatuí.',
            photo: '../../src/img/ademir-polis.jpeg',
            email: 'presidente@lionsclubetatui.org.br',
            phone: '+5515999999999'
        }
    ],

    // Governadores de Distrito
    governors: [
        {
            id: 4,
            name: 'PMJF Aparecida Maria Millen de Miranda',
            title: 'Governadora do Distrito LC-2',
            period: 'AL 2020-2021',
            achievement: 'Primeira mulher Governadora do Distrito, liderou durante as comemorações dos 60 anos do clube',
            photo: '../../src/img/aparecida-maria-millen-de-miranda.jpeg'
        },
        {
            id: 3,
            name: 'MJF Rubens Mesadri',
            title: 'Governador do Distrito LC-2',
            period: 'AL 2017-2018',
            achievement: 'Gestão marcada pela resiliência e fortalecimento dos clubes do distrito',
            photo: '../../src/img/rubens-mesadri.jpeg'
        },
        {
            id: 2,
            name: 'MJF Daniel Cubas',
            title: 'Governador do Distrito LC-2',
            period: 'AL 2011-2012',
            achievement: 'Reconhecido pelo fortalecimento institucional e desenvolvimento de lideranças',
            photo: '../../src/img/daniel-cubas.jpeg'
        },
        {
            id: 1,
            name: 'MJF Christian Pereira de Camargo',
            title: 'Governador do Distrito LC-2',
            period: 'AL 2005-2006',
            achievement: 'Pioneiro em diversas iniciativas de serviço à comunidade no distrito',
            photo: '../../src/img/christian-pereira-de-camargo.jpeg'
        }
    ],

    // Ex-Diretores (Timeline)
    pastDirectors: [
        {
            id: 4,
            name: 'CL Ademir Polis',
            period: '2024 - Atual',
            year: '2024',
            quote: '"Liderar é servir com humildade e inspirar com exemplo. Nosso maior legado é o impacto positivo na vida das pessoas."',
            photo: '../../src/img/ademir-polis.jpeg'
        },
        {
            id: 3,
            name: 'PMJF Aparecida Maria Millen de Miranda',
            period: '2020 - 2021',
            year: '2020',
            quote: '"Celebrar 60 anos de história foi honrar todos que dedicaram sua vida ao serviço da comunidade tatuiana."',
            photo: '../../src/img/aparecida-maria-millen-de-miranda.jpeg'
        },
        {
            id: 2,
            name: 'MJF Rubens Mesadri',
            period: '2017 - 2018',
            year: '2017',
            quote: '"Liderar durante tempos desafiadores nos ensina que a resiliência é a base de toda transformação positiva."',
            photo: '../../src/img/rubens-mesadri.jpeg'
        },
        {
            id: 1,
            name: 'MJF Daniel Cubas',
            period: '2011 - 2012',
            year: '2011',
            quote: '"O verdadeiro sucesso de uma gestão se mede pelo fortalecimento das instituições e pelo crescimento coletivo."',
            photo: '../../src/img/daniel-cubas.jpeg'
        }
    ]
};

// Função auxiliar para garantir que os arrays estejam sempre ordenados
function sortDataByRecent() {
    if (leadersData.boardMembers) {
        leadersData.boardMembers.sort((a, b) => b.id - a.id);
    }
    if (leadersData.governors) {
        leadersData.governors.sort((a, b) => b.id - a.id);
    }
    if (leadersData.pastDirectors) {
        leadersData.pastDirectors.sort((a, b) => b.id - a.id);
    }
}

// Chamar a função para garantir ordenação
sortDataByRecent();

// ===== DIRETOR ATUAL =====
function initCurrentDirector() {
    const directorSection = document.querySelector('.current-director-section');
    if (!directorSection || typeof leadersData === 'undefined') return;
    
    const director = leadersData.currentDirector;
    
    // Atualizar foto
    const directorPhoto = document.querySelector('.director-main-photo');
    if (directorPhoto) {
        directorPhoto.src = director.photo;
        directorPhoto.alt = director.name;
    }
    
    // Atualizar nome
    const directorNameElements = document.querySelectorAll('.director-name');
    directorNameElements.forEach(el => {
        el.textContent = director.name;
    });
    
    // Atualizar título
    const directorTitle = document.querySelector('.director-title span');
    if (directorTitle) {
        directorTitle.textContent = director.title;
    }
    
    // Atualizar informações
    const infoItems = document.querySelectorAll('.director-info-item');
    if (infoItems.length >= 3) {
        // Mandato
        const mandateIcon = infoItems[0].querySelector('i');
        const mandateSpan = infoItems[0].querySelector('span');
        if (mandateSpan) mandateSpan.textContent = `Mandato: ${director.mandate}`;
        
        // Lions desde
        const sinceIcon = infoItems[1].querySelector('i');
        const sinceSpan = infoItems[1].querySelector('span');
        if (sinceSpan) sinceSpan.textContent = `Lions desde: ${director.since}`;
        
        // Formação
        const educationIcon = infoItems[2].querySelector('i');
        const educationSpan = infoItems[2].querySelector('span');
        if (educationSpan) educationSpan.textContent = `Formação: ${director.education}`;
    }
    
    // Atualizar descrição
    const descriptionParagraphs = document.querySelectorAll('.director-description p');
    if (descriptionParagraphs.length >= 2) {
        descriptionParagraphs[0].textContent = director.description[0];
        descriptionParagraphs[1].textContent = director.description[1];
    }
    
    // Atualizar citação
    const blockquote = document.querySelector('.director-quote-hero blockquote');
    if (blockquote) {
        blockquote.textContent = director.quote;
    }
}

// ===== CAROUSEL DA DIRETORIA =====
function initBoardCarousel() {
    const leaderCarousel = document.querySelector('.leader-carousel');
    const leaderCards = document.querySelectorAll('.leader-card');
    const prevBtn = document.querySelector('.leader-carousel-btn.prev');
    const nextBtn = document.querySelector('.leader-carousel-btn.next');
    const indicatorsContainer = document.querySelector('.leader-carousel-indicators');
    
    if (!leaderCarousel || !prevBtn || !nextBtn || !indicatorsContainer) return;
    
    // Verificar se os dados existem
    if (typeof leadersData === 'undefined' || !leadersData.boardMembers) return;
    
    // Recriar os cards com base nos dados
    recreateBoardCards();
    
    let currentIndex = 0;
    let autoSlideInterval;
    let cardsPerView = getCardsPerView();
    
    // Recriar os cards da diretoria
    function recreateBoardCards() {
        leaderCarousel.innerHTML = '';
        
        leadersData.boardMembers.forEach(member => {
            const card = document.createElement('div');
            card.className = 'leader-card';
            
            card.innerHTML = `
                <div class="leader-avatar">
                    <img src="${member.photo}" alt="${member.name}" loading="lazy">
                </div>
                <div class="leader-content">
                    <h3 class="leader-name">${member.name}</h3>
                    <p class="leader-role">${member.role}</p>
                    <p class="leader-description">${member.description}</p>
                    <div class="leader-contacts">
                        <a href="mailto:${member.email}" class="contact-link" aria-label="Enviar email">
                            <i class="fas fa-envelope"></i>
                            <span>Email</span>
                        </a>
                        <a href="tel:${member.phone}" class="contact-link" aria-label="Ligar">
                            <i class="fas fa-phone"></i>
                            <span>Telefone</span>
                        </a>
                    </div>
                </div>
            `;
            
            leaderCarousel.appendChild(card);
        });
    }
    
    // Criar indicadores
    function createIndicators() {
        indicatorsContainer.innerHTML = '';
        const totalSlides = Math.ceil(leadersData.boardMembers.length / cardsPerView);
        
        for (let i = 0; i < totalSlides; i++) {
            const indicator = document.createElement('button');
            indicator.className = 'leader-carousel-indicator';
            if (i === 0) indicator.classList.add('active');
            indicator.setAttribute('aria-label', `Ir para slide ${i + 1}`);
            indicator.addEventListener('click', () => goToSlide(i));
            indicatorsContainer.appendChild(indicator);
        }
    }
    
    // Determinar quantos cards cabem na tela
    function getCardsPerView() {
        if (window.innerWidth >= 1200) return 3;
        if (window.innerWidth >= 992) return 2;
        return 1;
    }
    
    // Atualizar view do carousel
    function updateCarousel() {
        const cards = document.querySelectorAll('.leader-card');
        if (cards.length === 0) return;
        
        const cardWidth = cards[0].offsetWidth + 40; // width + gap
        const translateX = -currentIndex * cardWidth * cardsPerView;
        leaderCarousel.style.transform = `translateX(${translateX}px)`;
        
        // Atualizar indicadores
        const indicators = document.querySelectorAll('.leader-carousel-indicator');
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentIndex);
        });
        
        // Atualizar estado dos botões
        const totalSlides = Math.ceil(leadersData.boardMembers.length / cardsPerView);
        if (prevBtn) prevBtn.disabled = currentIndex === 0;
        if (nextBtn) nextBtn.disabled = currentIndex >= totalSlides - 1;
    }
    
    // Ir para slide específico
    function goToSlide(index) {
        const totalSlides = Math.ceil(leadersData.boardMembers.length / cardsPerView);
        if (index >= 0 && index < totalSlides) {
            currentIndex = index;
            updateCarousel();
            resetAutoSlide();
        }
    }
    
    // Próximo slide
    function nextSlide() {
        const totalSlides = Math.ceil(leadersData.boardMembers.length / cardsPerView);
        if (currentIndex < totalSlides - 1) {
            currentIndex++;
            updateCarousel();
            resetAutoSlide();
        }
    }
    
    // Slide anterior
    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
            resetAutoSlide();
        }
    }
    
    // Auto slide a cada 5 segundos
    function startAutoSlide() {
        stopAutoSlide();
        autoSlideInterval = setInterval(() => {
            const totalSlides = Math.ceil(leadersData.boardMembers.length / cardsPerView);
            if (currentIndex < totalSlides - 1) {
                currentIndex++;
            } else {
                currentIndex = 0;
            }
            updateCarousel();
        }, 5000);
    }
    
    function stopAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
        }
    }
    
    // Resetar auto slide quando usuário interagir
    function resetAutoSlide() {
        stopAutoSlide();
        startAutoSlide();
    }
    
    // Inicializar
    function init() {
        createIndicators();
        
        // Pequeno delay para garantir que os cards foram renderizados
        setTimeout(() => {
            updateCarousel();
            startAutoSlide();
        }, 100);
        
        // Event listeners
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
        
        // Pausar auto slide quando mouse estiver sobre o carousel
        leaderCarousel.addEventListener('mouseenter', stopAutoSlide);
        leaderCarousel.addEventListener('mouseleave', startAutoSlide);
        
        // Atualizar no resize
        window.addEventListener('resize', () => {
            const newCardsPerView = getCardsPerView();
            if (newCardsPerView !== cardsPerView) {
                cardsPerView = newCardsPerView;
                currentIndex = 0;
                createIndicators();
                updateCarousel();
            }
        });
        
        // Pausar auto-play quando a aba não está visível
        document.addEventListener('visibilitychange', function() {
            if (document.hidden) {
                stopAutoSlide();
            } else {
                startAutoSlide();
            }
        });
    }
    
    init();
}

// ===== GOVERNADORES DE DISTRITO =====
function initGovernorsCards() {
    const governorsGrid = document.querySelector('.governors-grid');
    if (!governorsGrid || typeof leadersData === 'undefined' || !leadersData.governors) return;
    
    // Limpar grid
    governorsGrid.innerHTML = '';
    
    // Recriar cards dos governadores
    leadersData.governors.forEach(governor => {
        const card = document.createElement('div');
        card.className = 'governor-card';
        card.setAttribute('data-id', governor.id);
        
        card.innerHTML = `
            <div class="governor-badge">
                <i class="fas fa-crown"></i>
            </div>
            <div class="governor-photo">
                <img src="${governor.photo}" alt="${governor.name}" loading="lazy">
            </div>
            <div class="governor-info">
                <h3 class="governor-name">${governor.name}</h3>
                <span class="governor-title">${governor.title}</span>
                <div class="governor-period">
                    <i class="fas fa-calendar-alt"></i>
                    <span>${governor.period}</span>
                </div>
                <div class="governor-achievement">
                    <i class="fas fa-star"></i>
                    ${governor.achievement}
                </div>
            </div>
        `;
        
        governorsGrid.appendChild(card);
    });
    
    // Animar cards ao scroll
    animateGovernorsOnScroll();
}

// ===== TIMELINE DE EX-DIRETORES =====
function initDirectorsTimeline() {
    const timelineContainer = document.querySelector('.timeline-container-directors');
    if (!timelineContainer || typeof leadersData === 'undefined' || !leadersData.pastDirectors) return;
    
    // Salvar a nota histórica
    const historicalNote = timelineContainer.querySelector('.historical-note-timeline');
    
    // Limpar container (manter apenas a linha de progresso)
    const timelineLine = timelineContainer.querySelector('.timeline-line-directors');
    timelineContainer.innerHTML = '';
    
    if (timelineLine) {
        timelineContainer.appendChild(timelineLine);
    } else {
        // Recriar linha se não existir
        const newTimelineLine = document.createElement('div');
        newTimelineLine.className = 'timeline-line-directors';
        newTimelineLine.id = 'timelineLine';
        
        const lineProgress = document.createElement('div');
        lineProgress.className = 'line-progress-directors';
        lineProgress.id = 'timelineProgressDirectors';
        
        newTimelineLine.appendChild(lineProgress);
        timelineContainer.appendChild(newTimelineLine);
    }
    
    // Adicionar cards dos ex-diretores (ordenados por ano decrescente)
    leadersData.pastDirectors.forEach(director => {
        const item = document.createElement('div');
        item.className = 'timeline-item-director';
        item.setAttribute('data-year', director.year);
        
        item.innerHTML = `
            <div class="timeline-marker-director">
                <div class="marker-dot-director"></div>
                <div class="marker-year-director">${director.year}</div>
            </div>
            <div class="timeline-card-director">
                <div class="director-photo-timeline">
                    <img src="${director.photo}" alt="${director.name}" loading="lazy">
                </div>
                <div class="director-info-timeline">
                    <h3 class="director-name-timeline">${director.name}</h3>
                    <div class="director-period-timeline">${director.period}</div>
                    <p class="director-quote-timeline">${director.quote}</p>
                </div>
            </div>
        `;
        
        timelineContainer.appendChild(item);
    });
    
    // Adicionar nota histórica de volta
    if (historicalNote) {
        timelineContainer.appendChild(historicalNote);
    } else {
        // Recriar nota histórica
        const newHistoricalNote = document.createElement('div');
        newHistoricalNote.className = 'historical-note-timeline';
        newHistoricalNote.innerHTML = `
            <div class="note-content-timeline">
                <i class="fas fa-history"></i>
                <p>Esta timeline homenageia alguns dos mais de 30 diretores que guiaram o Lions Clube de Tatuí
                desde sua fundação. Cada um contribuiu de forma única para nosso crescimento e impacto
                comunitário, construindo uma história de quase 70 anos de serviço voluntário.</p>
            </div>
        `;
        timelineContainer.appendChild(newHistoricalNote);
    }
    
    // Inicializar animação da timeline
    initTimelineAnimation();
}

// ===== TIMELINE ANIMATION =====
function initTimelineAnimation() {
    const timelineProgress = document.getElementById('timelineProgressDirectors');
    const timelineItems = document.querySelectorAll('.timeline-item-director');
    const timelineSection = document.querySelector('.ex-directors-timeline-section');
    
    if (!timelineProgress || !timelineSection) return;
    
    function updateTimeline() {
        // Animação dos itens
        const triggerBottom = window.innerHeight * 0.8;
        
        timelineItems.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            if (itemTop < triggerBottom) {
                item.classList.add('animated-item-director');
            }
        });
        
        // Cálculo do progresso da linha
        const rect = timelineSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;
        
        const sectionTop = timelineSection.offsetTop;
        const sectionHeight = timelineSection.offsetHeight;
        const sectionBottom = sectionTop + sectionHeight;
        const currentScroll = scrollY + windowHeight;
        
        let progress = 0;
        
        if (currentScroll > sectionTop && scrollY < sectionBottom) {
            const scrolledPast = currentScroll - sectionTop;
            const totalToScroll = sectionHeight + windowHeight;
            progress = scrolledPast / totalToScroll;
        } else if (scrollY >= sectionBottom) {
            progress = 1;
        }
        
        progress = Math.max(0, Math.min(1, progress));
        timelineProgress.style.height = (progress * 100) + '%';
    }
    
    // Throttle para performance
    let ticking = false;
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(function() {
                updateTimeline();
                ticking = false;
            });
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
    window.addEventListener('resize', requestTick);
    
    // Inicializar
    setTimeout(updateTimeline, 300);
}

// ===== ANIMAÇÃO DOS CARDS AO SCROLL =====
function initAnimationOnScroll() {
    const governorCards = document.querySelectorAll('.governor-card');
    
    function checkGovernorCards() {
        const triggerBottom = window.innerHeight * 0.8;
        
        governorCards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            
            if (cardTop < triggerBottom) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    }
    
    window.addEventListener('scroll', checkGovernorCards);
    checkGovernorCards();
}

function animateGovernorsOnScroll() {
    const governorCards = document.querySelectorAll('.governor-card');
    
    // Resetar estilos
    governorCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
    });
    
    function checkCards() {
        const triggerBottom = window.innerHeight * 0.8;
        
        governorCards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            
            if (cardTop < triggerBottom) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    }
    
    window.addEventListener('scroll', checkCards);
    setTimeout(checkCards, 300);
}