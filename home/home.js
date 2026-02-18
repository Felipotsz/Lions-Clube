// Funcionalidades específicas da página inicial

document.addEventListener('DOMContentLoaded', function () {
    // Dados dos cards do carousel
    const carouselData = [
        {
            id: 7,
            title: "Nova Campanha de Arrecadação",
            description: "Iniciamos uma nova campanha para arrecadar fundos e alimentos para as famílias carentes da região de Tatuí. Participe e faça a diferença!",
            image: "https://via.placeholder.com/400x300/4a6d99/ffffff?text=Nova+Campanha",
            link: {
                url: "https://lionsclubetatui.blogspot.com/",
                target: "_blank"
            }
        },
        {
            id: 6,
            title: "Campanha de Doação de Sangue",
            description: "Organizamos campanhas periódicas de doação de sangue em parceria com o hemocentro local, mobilizando a comunidade para salvar vidas.",
            image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjB8zCU3HgzHKhcqISb7sWOlS6126Psgl_WL8LZW7jrOn1S6PClOJwESxHKPYu4oEMf-3_alSdqi4XL6eKXfdzio9pExlCo6J40rmgLBBrOtIUwQw9Jzc-YabfwDXZhGHnvpL9guVGNBXg/s1600/004.JPG",
            link: {
                url: "https://lionsclubetatui.blogspot.com/2014/02/doacao-ao-banco-de-sangue.html",
                target: "_blank"
            }
        },
        {
            id: 5,
            title: "Distribuição de Cestas Básicas",
            description: "Durante está ação, distribuímos diversas cestas básicas para o \"Recanto do Bom Velhinho\" em Tatuí.",
            image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjd5P5pV56PH30zHkGErz59o8ou-FEqWC0IfxJbDbcsq9utMrMlgAv_mJlRGmEPQx0ieY10cGKEIbdXhKN8RR1WKGMOGCRB3nAzCt3FTNfNiwmwJAYB6gbVeBc72YldQHcmep8mvq0GJDA/s320/018.JPG",
            link: {
                url: "https://lionsclubetatui.blogspot.com/2012/10/recanto-do-bom-velhinho-recebe-cestas.html",
                target: "_blank"
            }
        },
        {
            id: 4,
            title: "Projeto Visão para Todos",
            description: "Realizamos exames de vista gratuitos e doamos óculos para crianças e idosos que não têm condições de adquirir.",
            image: "https://scontent.fsod1-2.fna.fbcdn.net/v/t39.30808-6/485140367_953021246998250_7286947022055891360_n.jpg?stp=dst-jpg_s590x590_tt6&_nc_cat=110&ccb=1-7&_nc_sid=127cfc&_nc_ohc=NfkYIYhPgncQ7kNvwEYb4jP&_nc_oc=Adl80L4PMz55vJajFo-WuEuKM3YfWS6-4rBgtDr8IGo2hViecir4393IkBQjgdA2bhg&_nc_zt=23&_nc_ht=scontent.fsod1-2.fna&_nc_gid=Hq34nburGUpQPNaSZlUqMQ&oh=00_Afr9mwinJ-vebmhRxW-hM7UPMJIQlFYNZ02mS7Jdlg34TQ&oe=6980B303",
            link: {
                url: "https://www.facebook.com/lionsclubedetatui.org.br/posts/campanha-da-vis%C3%A3ona-sede-do-lions-clube-de-tatu%C3%AD-na-manh%C3%A3-de-11-de-novembro-de-2/865090712457971",
                target: "_blank"
            }
        },
        {
            id: 3,
            title: "Ação Ambiental: Plantio de Árvores",
            description: "Em parceria com a prefeitura, plantamos mais de 100 mudas nativas em áreas públicas para conscientizar sobre preservação ambiental.",
            image: "https://www2.tatui.sp.gov.br/wp-content/uploads/2025/10/semana-municipal-de-arborizacao-urbana-2025_mega-plantio-no-parque-maria-tuca.jpeg",
            link: {
                url: "https://portal.tatui.sp.gov.br/noticias/agricultura-e-meio-ambiente/mais-de-mil-pessoas-participam-da-semana-municipal-da-arborizacao-urbana-que-plantou-208-arvores-e-doou-205-mudas-28",
                target: "_blank"
            }
        },
        {
            id: 2,
            title: "Apoio a Instituições de Caridade",
            description: "Fornecemos apoio financeiro e voluntário para instituições que cuidam de idosos e pessoas com deficiência em nossa região.",
            image: "https://scontent.fsod1-2.fna.fbcdn.net/v/t39.30808-6/616462185_1183738020593237_1529323588780560573_n.jpg?stp=dst-jpg_p180x540_tt6&_nc_cat=104&ccb=1-7&_nc_sid=127cfc&_nc_ohc=0oYNsC1fZQAQ7kNvwGZUvwp&_nc_oc=AdncgvXkYB2Jvm8L5kmHff88h5VCgiFj2wI0qw2xFpEOFpkf7jztJFEEdobVeIVDWi0&_nc_zt=23&_nc_ht=scontent.fsod1-2.fna&_nc_gid=JLZ-vr6R-KYnbVDwQQDbDg&oh=00_AfqwV4zUANCQw3exri8m8PWBiEPsqMEJ13Kv2pCuQp0ieA&oe=6980BA20",
            link: {
                url: "https://www.facebook.com/lionsclubedetatui.org.br/posts/doa%C3%A7%C3%A3o-de-alimentos-para-entidadeno-domingo-1101-o-lions-clube-de-tatu%C3%AD-em-mais-/1183738110593228/",
                target: "_blank"
            }
        },
        {
            id: 1,
            title: "Lions Mund 2025",
            description: "Início de uma iniciativa que envolve o Lions Clube de Tatuí, o LEO Clube de Tatuí, a Fatec Tatuí, o Conselho da Juventude e o Lar Donato Flores.",
            image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgkXoK2bSSettWw9AiVZbH0P-ymyKlyFEJdjQBfWYRb6gR3HVauYj9oEn9HTXlPQOoGcTxwW97al8168529SIfO2doYubCOlFMGpTCKkr-NpI1q7B48EU-sZ2MQvMF8eQYkXsn6BYhi6MKfbJu9QXmsHa9GXg5Sy2fCY7SQsWEx34Wqvp-9T7tMk3YHNKUs/s600/3%20-%20WhatsApp%20Image%202025-02-20%20at%2008.27.57.jpeg",
            link: {
                url: "https://lionsclubetatui.blogspot.com/2025/02/lions-mund-2025-inicio-do-projeto-no.html",
                target: "_blank"
            }
        }
    ];

    // Dados das atividades 
    const allActivitiesData = [
        {
            id: 3,
            title: "Jantar Beneficente do Lions Clube de Tatuí",
            day: "24",
            month: "Out",
            date: "sáb., 24 de out.",
            location: "Tatuí",
            description: "Semestralmente o Lions Clube de Tatuí desenvolve um tradicional Jantar, com bingo. A atividade acontece na sede do Clube e busca destinar recursos para instituições com importante atuação em nosso município.",
            image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjM5k216Um7GPw6BKhoj5tWu_u1OHWeCpA9z20nyGL81B3fM2f8R30n08SXuOFnvg-koOuhKMBzfR_8AZmHbr3j7i0wtc3VkADfaEKkZBLacJ8qJbSd80lBDAoT1nzLkGVDmzLcwRctp3slgUPWVSqtTrjlW-leQGM53d9bjpOMJo3y1gi9HuyL8dJ7ktFO/s600/81%20-%20Jantar%20beneficente%20092.JPG",
            link: "https://lionsclubetatui.blogspot.com/2025/10/jantar-beneficente-2025-foi-realizado.html"
        },
        {
            id: 2,
            title: "Ação Educativa do Clube de Tatuí",
            day: "29",
            month: "Set",
            date: "sáb., 29 de nov.",
            location: "Praça da Matriz, Tatuí",
            description: "Promovemos uma importante ação de conscientização no Recanto Betel, reforçando o compromisso da instituição com a saúde e o bem-estar da comunidade.",
            image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgBfZXYHmy_jQ7HZb4Z3Wwv7m_Tu5SJlHwaoL1pA_8EwaGqbCe_pp4Uwz0_sDPclDeF_nlVlE38o_Kv_VWGU1WeNCkl5JHVD-uVnmseQM5tZH5l08Of7mT8eipR5lxQpYGwozr29sx155XgsZ-K-aDxLpcwvIUPj5uoFawq5aN3-1hdwG6FIhPQAQ0TPisH/s600/6%20-%20Recanto%20Betel%20%281%29.jpeg",
            link: "https://lionsclubetatui.blogspot.com/2025/11/lions-clube-de-tatui-realiza-acao.html"
        },
        {
            id: 1,
            title: "Entrega de Kits de Higiene Pessoal",
            day: "15",
            month: "Out",
            date: "sáb., 29 de nov.",
            location: "Unidades de Saúde de Tatuí",
            description: "Realizamos a entrega de Kits de Higiene Pessoal graças ao apoio da Fundação do Distrito Lions LC-2 para três instituições de nossa cidade: Casa do Bom Menino, Casa Transitória e Recanto Betel.",
            image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiCoThsx5bSndVBV3t8HJDAJhinx6e_Cklv_v-X5YJw0VYB6rN9-EfzP3wqQ_i_PjHK83Vbt4z9riMI2rAGPeTSxW1FsS2G_nKpjKTIFJAIhk4rf8KwxZjkoF7gfPbL7WnouUDihTDrrXKHpOz6jlvhcH9_tfJt-3XU9TWcPQlpbb35JOEAVsKHXRThcD8w/s600/2%20-%20Doa+%C2%BA+%C3%BAo%20Recantos%20%284%29.jpeg",
            link: "https://lionsclubetatui.blogspot.com/2025/11/ions-clube-de-tatui-realiza-entrega-de.html"
        }
    ];

    // Atividades inicialmente visíveis (primeiras 3)
    const initialActivitiesData = allActivitiesData.slice(0, 3);

    // Controle de quantas atividades já foram carregadas
    let loadedActivitiesCount = 3;

    // Inicializar o carousel
    initCarousel(carouselData);

    // Inicializar as atividades (com as primeiras 3)
    initActivities(initialActivitiesData, allActivitiesData);
});

// Função para inicializar as atividades
function initActivities(initialData, allData) {
    const activitiesList = document.querySelector('.activities-list');

    if (!activitiesList) return;

    // Criar atividades iniciais
    function createActivities(data) {
        activitiesList.innerHTML = '';

        data.forEach((item, index) => {
            const activityItem = document.createElement('div');
            activityItem.className = 'activity-item';
            activityItem.setAttribute('data-id', item.id);

            activityItem.innerHTML = `
                <div class="activity-image">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                    <div class="activity-date-badge">
                        <span class="badge-day">${item.day}</span>
                        <span class="badge-month">${item.month}</span>
                    </div>
                </div>
                <div class="activity-content">
                    <div class="activity-header">
                        <h3>${item.title}</h3>
                        <div class="activity-datetime">
                            <i class="far fa-calendar-alt"></i>
                            <span class="date-text">${item.date}</span>
                            <i class="fas fa-map-marker-alt"></i>
                            <span class="location-text">${item.location}</span>
                        </div>
                    </div>

                    <div class="activity-description">
                        <p>${item.description}</p>
                    </div>

                    <a href="${item.link}" target="_blank" class="btn btn-outline activity-btn">
                        <i class="fas fa-info-circle"></i> Saber Mais
                    </a>
                </div>
            `;

            activitiesList.appendChild(activityItem);
        });

        // Adicionar botão "Ver Mais" se houver mais atividades para carregar
        if (data.length < allData.length) {
            addViewMoreButton();
        }
    }

    // Função para adicionar botão "Ver Mais"
    function addViewMoreButton() {
        // Verificar se já existe um botão para não duplicar
        const existingButton = document.querySelector('.view-more-container');
        if (existingButton) {
            existingButton.remove();
        }

        const viewMoreContainer = document.createElement('div');
        viewMoreContainer.className = 'view-more-container';
        viewMoreContainer.style.textAlign = 'center';
        viewMoreContainer.style.marginTop = '40px';

        const viewMoreBtn = document.createElement('a');
        viewMoreBtn.href = '#';
        viewMoreBtn.className = 'btn btn-outline view-more-btn';
        viewMoreBtn.innerHTML = 'Ver mais atividades <i class="fas fa-arrow-down"></i>';

        viewMoreBtn.addEventListener('click', function (e) {
            e.preventDefault();
            loadMoreActivities();
        });

        viewMoreContainer.appendChild(viewMoreBtn);
        activitiesList.parentNode.appendChild(viewMoreContainer);
    }

    // Função para carregar mais atividades (5 por vez)
    function loadMoreActivities() {
        // Obter o número atual de atividades visíveis
        const currentVisibleCount = document.querySelectorAll('.activity-item').length;

        // Calcular quantas atividades já foram carregadas
        let newlyLoadedCount = 0;

        // Carregar até 5 novas atividades
        for (let i = currentVisibleCount; i < allData.length; i++) {
            if (newlyLoadedCount >= 5) break;

            const item = allData[i];

            const activityItem = document.createElement('div');
            activityItem.className = 'activity-item';
            activityItem.setAttribute('data-id', item.id);

            // Adicionar classe para animação
            activityItem.style.opacity = '0';
            activityItem.style.animation = 'slideInLeft 0.8s ease forwards';
            activityItem.style.animationDelay = `${newlyLoadedCount * 0.1}s`;

            activityItem.innerHTML = `
                <div class="activity-image">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                    <div class="activity-date-badge">
                        <span class="badge-day">${item.day}</span>
                        <span class="badge-month">${item.month}</span>
                    </div>
                </div>
                <div class="activity-content">
                    <div class="activity-header">
                        <h3>${item.title}</h3>
                        <div class="activity-datetime">
                            <i class="far fa-calendar-alt"></i>
                            <span class="date-text">${item.date}</span>
                            <i class="fas fa-map-marker-alt"></i>
                            <span class="location-text">${item.location}</span>
                        </div>
                    </div>

                    <div class="activity-description">
                        <p>${item.description}</p>
                    </div>

                    <a href="${item.link}" target="_blank" class="btn btn-outline activity-btn">
                        <i class="fas fa-info-circle"></i> Saber Mais
                    </a>
                </div>
            `;

            activitiesList.appendChild(activityItem);
            newlyLoadedCount++;
        }

        // Atualizar o botão "Ver Mais"
        const currentTotalVisible = document.querySelectorAll('.activity-item').length;

        if (currentTotalVisible >= allData.length) {
            // Se todas as atividades foram carregadas, remover o botão
            const viewMoreContainer = document.querySelector('.view-more-container');
            if (viewMoreContainer) {
                viewMoreContainer.remove();
            }

            // Mostrar mensagem de fim da lista
            showEndMessage();
        } else {
            // Atualizar texto do botão mostrando quantas faltam
            const remainingCount = allData.length - currentTotalVisible;
            const viewMoreBtn = document.querySelector('.view-more-btn');
            if (viewMoreBtn) {
                viewMoreBtn.innerHTML = `Ver mais atividades (${remainingCount} restantes) <i class="fas fa-arrow-down"></i>`;
            }
        }
    }

    // Inicializar com as primeiras atividades
    createActivities(initialData);
}

// Função para inicializar o carousel
function initCarousel(data) {
    const carousel = document.getElementById('missionCarousel');
    const indicatorsContainer = document.getElementById('carouselIndicators');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');

    if (!carousel) return;

    // Variáveis de controle do carousel
    let currentIndex = 0;
    let cardsPerView = getCardsPerView();
    let totalSlides = Math.ceil(data.length / cardsPerView);

    // Criar cards do carousel
    function createCarouselCards() {
        carousel.innerHTML = '';
        indicatorsContainer.innerHTML = '';

        data.forEach((item, index) => {
            // Criar card
            const card = document.createElement('div');
            card.className = 'carousel-card';
            card.setAttribute('data-index', index);

            // Verificar se link é objeto ou string (para compatibilidade)
            let linkUrl, linkTarget, linkRel;

            if (typeof item.link === 'object' && item.link !== null) {
                // Se link é um objeto
                linkUrl = item.link.url || '#';
                linkTarget = item.link.target || '_self';
                linkRel = item.link.target === '_blank' ? 'noopener noreferrer' : '';
            } else {
                // Se link é uma string (para manter compatibilidade)
                linkUrl = item.link || '#';
                linkTarget = '_blank'; // Padrão para links externos
                linkRel = 'noopener noreferrer';
            }

            card.innerHTML = `
                <div class="carousel-img-container">
                    <img src="${item.image}" alt="${item.title}" class="carousel-img" loading="lazy">
                </div>
                <div class="carousel-content">
                    <h4>${item.title}</h4>
                    <p>${item.description}</p>
                    <a href="${linkUrl}" 
                       target="${linkTarget}" 
                       ${linkRel ? `rel="${linkRel}"` : ''}
                       class="btn btn-small">
                        Ver detalhes
                    </a>
                </div>
            `;

            carousel.appendChild(card);
        });

        // Criar indicadores
        for (let i = 0; i < totalSlides; i++) {
            const indicator = document.createElement('button');
            indicator.className = 'carousel-indicator';
            if (i === 0) indicator.classList.add('active');
            indicator.setAttribute('data-slide', i);
            indicator.setAttribute('aria-label', `Ir para slide ${i + 1}`);
            indicator.addEventListener('click', () => goToSlide(i));
            indicatorsContainer.appendChild(indicator);
        }

        // Atualizar posição do carousel
        updateCarouselPosition();
    }

    // Função para calcular quantos cards cabem na tela
    function getCardsPerView() {
        const width = window.innerWidth;
        if (width >= 1100) return 3;
        if (width >= 768) return 2;
        return 1;
    }

    // Função para atualizar a posição do carousel
    function updateCarouselPosition() {
        const cards = document.querySelectorAll('.carousel-card');
        if (cards.length === 0) return;

        const cardWidth = cards[0].offsetWidth;
        const gap = 30; // Valor do gap definido no CSS
        const translateX = -currentIndex * (cardWidth + gap) * cardsPerView;
        carousel.style.transform = `translateX(${translateX}px)`;

        // Atualizar indicadores ativos
        document.querySelectorAll('.carousel-indicator').forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentIndex);
        });

        // Atualizar estado dos botões
        if (prevBtn) prevBtn.disabled = currentIndex === 0;
        if (nextBtn) nextBtn.disabled = currentIndex >= totalSlides - 1;
    }

    // Função para ir para um slide específico
    function goToSlide(index) {
        currentIndex = index;
        updateCarouselPosition();
    }

    // Função para ir para o próximo slide
    function nextSlide() {
        if (currentIndex < totalSlides - 1) {
            currentIndex++;
            updateCarouselPosition();
        }
    }

    // Função para ir para o slide anterior
    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarouselPosition();
        }
    }

    // Inicializar carousel
    createCarouselCards();

    // Adicionar event listeners
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);

    // Atualizar ao redimensionar a janela
    let resizeTimeout;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            cardsPerView = getCardsPerView();
            totalSlides = Math.ceil(data.length / cardsPerView);
            createCarouselCards();
        }, 250);
    });

    // Auto-play do carousel
    let autoPlayInterval;

    function startAutoPlay() {
        stopAutoPlay(); // Parar qualquer intervalo existente
        autoPlayInterval = setInterval(() => {
            if (currentIndex < totalSlides - 1) {
                nextSlide();
            } else {
                goToSlide(0);
            }
        }, 6000); // Muda a cada 6 segundos
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    // Iniciar auto-play
    startAutoPlay();

    // Pausar auto-play quando o usuário interagir
    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', startAutoPlay);
    if (prevBtn) prevBtn.addEventListener('mouseenter', stopAutoPlay);
    if (nextBtn) nextBtn.addEventListener('mouseenter', stopAutoPlay);
    if (indicatorsContainer) indicatorsContainer.addEventListener('mouseenter', stopAutoPlay);

    // Swipe para mobile (opcional)
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoPlay();
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startAutoPlay();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const swipeDistance = touchEndX - touchStartX;

        if (Math.abs(swipeDistance) > swipeThreshold) {
            if (swipeDistance > 0) {
                // Swipe para direita - slide anterior
                prevSlide();
            } else {
                // Swipe para esquerda - próximo slide
                nextSlide();
            }
        }
    }
}