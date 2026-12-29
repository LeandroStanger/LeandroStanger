// ==================== STORE CENTRAL ====================
const AppState = {
    currentLang: 'pt',
    translations: {},
    supportedLangs: ['pt', 'en', 'es', 'fr', 'zh', 'de', 'ja', 'ko', 'it'],
    listeners: new Set(),

    setTranslations(lang, data) {
        if (!data || typeof data !== 'object') {
            console.error('Traduções inválidas:', data);
            return;
        }
        this.currentLang = lang;
        this.translations = data;
        this.notify();
    },

    subscribe(callback) {
        this.listeners.add(callback);
        return () => this.listeners.delete(callback);
    },

    notify() {
        this.listeners.forEach(cb => {
            try {
                cb();
            } catch (e) {
                console.error('Erro em listener:', e);
            }
        });
    }
};

// ==================== FALLBACK MÍNIMO ====================
const MINIMAL_TRANSLATIONS = {
    "site": { "title": "Leandro Stanger", "description": "Portfólio profissional" },
    "header": {
        "title": "Leandro Stanger",
        "subtitle1": "Desenvolvedor Full-Stack!",
        "subtitle2": "Estudante de Engenharia da Computação!",
        "btn_contact": "Contato",
        "btn_resume": "Currículo"
    },
    "scroll": "Scroll",
    "ongoing": "em andamento",
    "share": {
        "button": "Compartilhar",
        "native": "Mais opções...",
        "copy": "Copiar link",
        "copied": "Link copiado",
        "copy_error": "Não foi possível copiar o link",
        "share_error": "Não foi possível compartilhar",
        "whatsapp": "WhatsApp",
        "linkedin": "LinkedIn",
        "facebook": "Facebook",
        "x": "X",
        "email": "E-mail"
    },
    "sections": {
        "curriculo": {
            "experiencia": {
                "brand_button": "Marcas que trabalhei",
                "brands_count": "+ {count} marcas",
                "carousel_pause": "Pausar carrossel",
                "carousel_play": "Reproduzir carrossel"
            }
        },
        "projetos": {
            "found": "projetos encontrados",
            "no_results_title": "Nenhum projeto",
            "no_results_desc": "Tente novamente.",
            "code": "Código",
            "demo": "Demo",
            "load_more": "Ver mais",
            "filtros": {
                "todos": "Todos",
                "frontend": "Front-end",
                "backend": "Back-end",
                "fullstack": "Full-Stack",
                "banco_dados": "Banco de Dados"
            }
        },
        "doacoes": {
            "crypto": { "load_more": "Carregar mais" }
        },
        "feed": {
            "title": "Feed de Atualizações",
            "subtitle": "Últimas novidades",
            "items": [
                {
                    "title": "Versão V2.14: certificação detalhada no currículo",
                    "text": "A seção Certificações agora informa de forma completa a certificação Promotor de Gestão, Inovação e Tecnologia para Engenharia. O currículo gerado inclui emitente, período e carga horária de 240 horas, além do link para o certificado oficial.",
                    "date": "Publicado em: 13/12/2026"
                },
                {
                    "title": "Versão V2.13: indicações Unopar e novas certificações",
                    "text": "Atualizamos o botão de indicação da Unopar e adicionamos o código 135742 em uma caixa própria com botão de cópia. O 5º semestre agora aparece como “Em Breve” em destaque amarelo. Criamos a seção Certificações com o certificado Promotor de Gestão, Inovação e Tecnologia para Engenharia, emitido pela Unopar com carga horária de 240 horas, e corrigimos o tamanho da seção Experiência Profissional.",
                    "date": "Publicado em: 13/12/2026"
                },
                {
                    "title": "Versão V2.12: carrosséis sem duplicações e imagens WebP",
                    "text": "Os carrosséis de tecnologias agora não repetem ícones e ficam parados quando todos os itens cabem. Adicionamos GridCraft e WordCraft à categoria Ferramentas. Convertemos as imagens PNG/JPG do site para WebP, atualizamos os caminhos e reduzimos o tamanho total das imagens de aproximadamente 56,5 MB para 11,1 MB.",
                    "date": "Publicado em: 11/11/2026"
                },
                {
                    "title": "Versão V2.3.9: anúncio de suporte remoto e ajustes visuais",
                    "text": "Adicionamos ao carrossel o anúncio de suporte remoto, com link direto para a página do serviço. Também ajustamos as cores do botão “Entrar em Contato” e do carrossel de marcas no tema claro para melhorar o contraste.",
                    "date": "Publicado em: 26/10/2026"
                },
                {
                    "title": "Versão V2.3.4: fechamento controlado da prévia do currículo",
                    "text": "A pré-visualização do currículo agora só fecha pelo botão “Fechar”. Clicar nos cantos ou no fundo não encerra mais a janela.",
                    "date": "Publicado em: 14/10/2026"
                },
                {
                    "title": "Versão V2.3.3: cabeçalho do currículo com cantos arredondados",
                    "text": "Arredondamos os cantos do cabeçalho do currículo na prévia e no PDF para deixar o visual mais consistente.",
                    "date": "Publicado em: 14/10/2026"
                },
                {
                    "title": "Versão V2.3.2: foto no currículo e correção da geração do PDF",
                    "text": "Adicionamos a foto de perfil ao currículo e corrigimos o erro que impedia a geração do PDF pelo botão de download.",
                    "date": "Publicado em: 14/10/2026"
                },
                {
                    "title": "Correções da versão V2.3.1: PDF padronizado em todos os dispositivos",
                    "text": "Corrigimos a geração do currículo em PDF para manter o mesmo layout no desktop e no celular. O arquivo agora é gerado em uma única página, com tamanho e proporções consistentes.",
                    "date": "Publicado em: 14/10/2026"
                },
                {
                    "title": "Nova versão V2.3: gerador de currículo com prévia e PDF!",
                    "text": "Ao clicar em “Baixar currículo”, você pode conferir uma prévia do currículo e gerar o arquivo PDF para download.",
                    "date": "Publicado em: 14/10/2026"
                },
                {
                    "title": "Novo carrossel de marcas trabalhadas!",
                    "text": "A seção \"Marcas que trabalhei\" agora é exibida em um carrossel automático, com controles para pausar e retomar. A lista reúne apenas marcas com as quais trabalhei.",
                    "date": "Publicado em: 07/10/2026"
                },
                {
                    "title": "Novo sistema de anúncios no site!",
                    "text": "Atualizamos o sistema de anúncios para direcionar cada banner para a solução correta da Leandro Stanger Soluções em Informática, com links mais específicos para criação, formatação, recuperação e manutenção.",
                    "date": "Publicado em: 04/10/2026"
                },
                { "title": "Exemplo", "text": "Conteúdo de exemplo.", "date": "Hoje" },
                {
                    "title": "Novo idioma suportado: Italiano!",
                    "text": "Agora o site oferece suporte completo para o idioma Italiano (Italiano). Explore o conteúdo em mais um idioma e compartilhe com seus contatos!",
                    "date": "Publicado em: 04/08/2026"
                }
            ],
            "load_more": "Carregar mais"
        },
        "status": {
            "label": "Status:",
            "online": "Online"
        }
    },
    "footer": {
        "tagline": "Desenvolvedor Full-Stack",
        "copyright_prefix": "© 2025 - ",
        "copyright_suffix": " Leandro Stanger."
    }
};

// ==================== MÓDULO I18N ====================
const I18n = {
    async loadTranslations(lang) {
        if (lang === AppState.currentLang && Object.keys(AppState.translations).length > 0) {
            return true;
        }

        try {
            const response = await fetch(`locales/${lang}.json?v=2.12`);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();
            if (data && typeof data === 'object') {
                AppState.setTranslations(lang, data);
                return true;
            }
            throw new Error('JSON inválido');
        } catch (error) {
            console.warn(`Falha ao carregar ${lang}.`, error);
            if (lang !== 'pt') {
                return this.loadTranslations('pt');
            } else {
                console.warn('Usando fallback mínimo.');
                AppState.setTranslations('pt', MINIMAL_TRANSLATIONS);
                return false;
            }
        }
    },

    t(key, options = {}) {
        let value = key.split('.').reduce((obj, k) => obj?.[k], AppState.translations);
        if (value === undefined) {
            value = key.split('.').reduce((obj, k) => obj?.[k], MINIMAL_TRANSLATIONS);
        }
        if (value === undefined) {
            console.warn(`Chave não encontrada: ${key}`);
            return `[${key}]`;
        }
        if (typeof value === 'string' && Object.keys(options).length > 0) {
            return value.replace(/\{(\w+)\}/g, (_, v) => options[v] || '');
        }
        return value;
    },

    translateStaticElements() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = this.t(key);
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                const placeholderKey = el.getAttribute('data-i18n-placeholder');
                if (placeholderKey) el.placeholder = this.t(placeholderKey);
                else el.value = translation;
            } else {
                el.innerHTML = translation;
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            el.placeholder = this.t(el.getAttribute('data-i18n-placeholder'));
        });

        document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
            el.setAttribute('aria-label', this.t(el.getAttribute('data-i18n-aria-label')));
        });

        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            el.title = this.t(el.getAttribute('data-i18n-title'));
        });

        document.title = this.t('site.title');
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', this.t('site.description'));

        document.documentElement.lang = AppState.currentLang === 'pt' ? 'pt-BR' : AppState.currentLang;
    },

    updateActiveButton() {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === AppState.currentLang);
        });
    },

    async setLanguage(lang) {
        if (!AppState.supportedLangs.includes(lang) || lang === AppState.currentLang) return;
        await this.loadTranslations(lang);
        setDefaultDonationTab();
    }
};

// ==================== ESTADO DOS ANÚNCIOS ====================
const adStates = {};

function initAdState(adId, imagesArray) {
    if (!adStates[adId]) {
        adStates[adId] = {
            currentIndex: 0,
            timer: null,
            progressFrame: null,
            swapTimer: null,
            progress: 0,
            isPlaying: false,
            images: imagesArray || []
        };
    }
    return adStates[adId];
}

function updateAd(adId, newIndex) {
    const state = adStates[adId];
    if (!state) return;
    const imgElement = document.getElementById(adId + '-img');
    const progressElement = document.getElementById(adId + '-progress');
    const progressContainer = progressElement?.parentElement;
    const indicator = document.getElementById(adId + '-indicator');
    const prevBtn = document.getElementById(adId + '-prev');
    const nextBtn = document.getElementById(adId + '-next');
    const navContainer = document.querySelector(`#${adId} .anuncio-nav`);

    if (!imgElement || !progressElement || !progressContainer) return;

    const total = state.images.length;

    state.currentIndex = newIndex;

    clearTimeout(state.swapTimer);
    if (state.progressFrame !== null) cancelAnimationFrame(state.progressFrame);
    state.progressFrame = null;

    imgElement.style.transition = 'opacity 0.18s ease';
    imgElement.style.opacity = '0';
    state.swapTimer = setTimeout(() => {
        const currentIndex = state.currentIndex;
        const image = state.images[currentIndex];
        imgElement.src = image.src;
        const imageNumber = image.src.match(/anuncio(\d+)\.webp$/)?.[1];
        imgElement.alt = `Anúncio ${imageNumber || currentIndex + 1}`;
        imgElement.onload = () => {
            if (state.currentIndex === currentIndex) imgElement.style.opacity = '1';
        };
        if (imgElement.complete && state.currentIndex === currentIndex) imgElement.style.opacity = '1';
    }, 180);

    if (total <= 1) {
        progressContainer.style.display = 'none';
        if (navContainer) navContainer.style.display = 'none';
        clearTimeout(state.timer);
        return;
    }

    progressContainer.style.display = 'block';
    if (navContainer) navContainer.style.display = 'flex';

    if (indicator) indicator.textContent = `${state.currentIndex + 1} / ${total}`;

    if (prevBtn) prevBtn.style.display = state.currentIndex === 0 ? 'none' : 'flex';
    if (nextBtn) nextBtn.style.display = state.currentIndex === total - 1 ? 'none' : 'flex';

    clearTimeout(state.timer);
    state.progress = 0;
    progressElement.style.transform = 'scaleX(0)';

    startProgress(adId);
    state.timer = setTimeout(() => {
        const next = (state.currentIndex + 1) % total;
        updateAd(adId, next);
    }, 25000);
}

function startProgress(adId) {
    const state = adStates[adId];
    if (!state) return;
    const progressElement = document.getElementById(adId + '-progress');
    if (!progressElement) return;
    const total = state.images.length;
    if (total <= 1) return;

    const startTime = performance.now();
    const duration = 25000;

    function updateProgress(timestamp) {
        const progress = Math.min((timestamp - startTime) / duration, 1);
        progressElement.style.transform = `scaleX(${progress})`;
        if (progress < 1) {
            state.progressFrame = requestAnimationFrame(updateProgress);
        } else {
            state.progressFrame = null;
        }
    }
    state.progressFrame = requestAnimationFrame(updateProgress);
}

function nextAd(adId) {
    const state = adStates[adId];
    if (!state) return;
    const total = state.images.length;
    if (total <= 1) return;
    if (state.currentIndex >= total - 1) return;
    clearTimeout(state.timer);
    updateAd(adId, state.currentIndex + 1);
}

function prevAd(adId) {
    const state = adStates[adId];
    if (!state) return;
    if (state.currentIndex <= 0) return;
    clearTimeout(state.timer);
    updateAd(adId, state.currentIndex - 1);
}

function setupAd(adId, imagesArray) {
    if (!Array.isArray(imagesArray) || imagesArray.length === 0) {
        const section = document.getElementById(adId);
        if (section) section.style.display = 'none';
        return;
    }

    const state = initAdState(adId, imagesArray);
    const randomIndex = Math.floor(Math.random() * imagesArray.length);
    const imgElement = document.getElementById(adId + '-img');
    if (imgElement) {
        imgElement.src = imagesArray[randomIndex].src;
        const imageNumber = imagesArray[randomIndex].src.match(/anuncio(\d+)\.webp$/)?.[1];
        imgElement.alt = `Anúncio ${imageNumber || randomIndex + 1}`;
        imgElement.style.opacity = '1';
    }
    state.currentIndex = randomIndex;
    updateAd(adId, randomIndex);

    const prevBtn = document.getElementById(adId + '-prev');
    const nextBtn = document.getElementById(adId + '-next');
    if (prevBtn) {
        const newPrev = prevBtn.cloneNode(true);
        prevBtn.parentNode.replaceChild(newPrev, prevBtn);
        newPrev.addEventListener('click', () => prevAd(adId));
    }
    if (nextBtn) {
        const newNext = nextBtn.cloneNode(true);
        nextBtn.parentNode.replaceChild(newNext, nextBtn);
        newNext.addEventListener('click', () => nextAd(adId));
    }
}

// ==================== CONTROLE DE VISIBILIDADE DOS ANÚNCIOS E ROTAÇÃO ====================
const anuncio1Images = [
    { src: 'img/anuncio/anuncio1.webp' }
];

let rotacaoTimeout1 = null;

function startAdRotation() {
    clearTimeout(rotacaoTimeout1);

    if (AppState.currentLang !== 'pt') return;

    setupAd('anuncio1', anuncio1Images);
}

function toggleAdsVisibility() {
    const anuncio1 = document.getElementById('anuncio1');
    const isPortuguese = AppState.currentLang === 'pt';

    if (anuncio1) {
        anuncio1.style.display = isPortuguese ? 'block' : 'none';
    }

    if (isPortuguese) {
        startAdRotation();
    } else {
        clearTimeout(rotacaoTimeout1);
        Object.keys(adStates).forEach(key => {
            if (adStates[key] && adStates[key].timer) {
                clearTimeout(adStates[key].timer);
            }
            if (adStates[key]?.progressFrame !== null) {
                cancelAnimationFrame(adStates[key].progressFrame);
                adStates[key].progressFrame = null;
            }
            clearTimeout(adStates[key]?.swapTimer);
        });
    }
    updateAdsScrollVisibility();
}

let adsScrollFrame = null;

function updateAdsScrollVisibility() {
    if (adsScrollFrame) return;

    adsScrollFrame = requestAnimationFrame(() => {
        const aboutSection = document.getElementById('sobre');
        const shouldShow = AppState.currentLang === 'pt' && aboutSection && window.scrollY >= aboutSection.offsetTop;

        document.getElementById('anuncio1')?.classList.toggle('is-visible', shouldShow);

        adsScrollFrame = null;
    });
}

window.addEventListener('scroll', updateAdsScrollVisibility, { passive: true });
updateAdsScrollVisibility();

// ==================== GERENCIADOR DE TEMA ====================
const ThemeManager = {
    init() {
        this.toggleBtn = document.getElementById('theme-toggle');
        if (!this.toggleBtn) return;

        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            document.documentElement.classList.add('light-theme');
            this.updateIcon(true);
        } else {
            document.documentElement.classList.remove('light-theme');
            this.updateIcon(false);
        }

        this.toggleBtn.addEventListener('click', () => this.toggle());
    },

    toggle() {
        const isLight = document.documentElement.classList.toggle('light-theme');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        this.updateIcon(isLight);

        this.toggleBtn.classList.add('toggling');
        setTimeout(() => {
            this.toggleBtn.classList.remove('toggling');
        }, 500);

        if (window.updateParticlesTheme) {
            window.updateParticlesTheme(isLight);
        }

        if (window.initDoacoes) {
            setTimeout(window.initDoacoes, 50);
        }
    },

    updateIcon(isLight) {
        if (!this.toggleBtn) return;
        const icon = this.toggleBtn.querySelector('i');
        if (icon) {
            icon.className = isLight ? 'fas fa-moon' : 'fas fa-sun';
        }
    }
};

// ==================== PARTICLES.JS COM SUPORTE A TEMA ====================
function initParticles(themeIsLight = false) {
    if (typeof particlesJS === 'undefined') {
        console.warn('Particles.js não carregado');
        return;
    }

    const config = {
        particles: {
            number: { value: 50, density: { enable: true, value_area: 800 } },
            shape: { type: 'polygon', polygon: { sides: 6 } },
            opacity: { value: 0.82, random: true, anim: { enable: true, speed: 0.65, opacity_min: 0.3, sync: false } },
            size: { value: 5, random: true, anim: { enable: true, speed: 2, size_min: 1.5, sync: false } },
            line_linked: { enable: true, distance: 150, width: 1.5 },
            move: { enable: true, speed: 1.45, direction: 'none', random: true, straight: false, out_mode: 'out', bounce: false, attract: { enable: false, rotateX: 600, rotateY: 1200 } }
        },
        interactivity: { detect_on: 'canvas', events: { onhover: { enable: false }, onclick: { enable: false }, resize: true } },
        retina_detect: true
    };

    if (themeIsLight) {
        config.particles.color = { value: '#3b82f6' };
        config.particles.opacity.value = 0.90;
        config.particles.opacity.anim.speed = 0.90;
        config.particles.line_linked.color = '#3b82f6';
        config.particles.line_linked.opacity = 0.90;
    } else {
        config.particles.color = { value: '#3b82f6' };
        config.particles.line_linked.color = '#3b82f6';
        config.particles.line_linked.opacity = 0.90;
    }

    if (window.pJSDom && window.pJSDom.length > 0) {
        window.pJSDom[0].pJS.fn.vendors.destroypJS();
        window.pJSDom = [];
    }

    particlesJS('particles-js', config);

    if (window.innerWidth < 768) {
        setTimeout(() => {
            if (window.pJSDom && window.pJSDom[0]) {
                window.pJSDom[0].pJS.particles.number.value = themeIsLight ? 15 : 20;
                window.pJSDom[0].pJS.fn.particlesRefresh();
            }
        }, 500);
    }
}

window.updateParticlesTheme = function (isLight) {
    initParticles(isLight);
};

// ==================== MÓDULO DE CÁLCULO DE PERÍODOS ====================
const ExperienceCalc = {
    calculatePeriod(start, end = new Date()) {
        const s = new Date(start);
        const e = end instanceof Date ? end : new Date(end);
        if (isNaN(s.getTime())) return { years: 0, months: 0 };
        let years = e.getFullYear() - s.getFullYear();
        let months = e.getMonth() - s.getMonth();
        if (months < 0) { years--; months += 12; }
        if (e.getDate() < s.getDate()) {
            months--;
            if (months < 0) { years--; months += 12; }
        }
        return { years, months };
    },

    formatPeriod(period, lang) {
        const labels = {
            pt: { y: ['ano', 'anos'], m: ['mês', 'meses'] },
            en: { y: ['year', 'years'], m: ['month', 'months'] },
            es: { y: ['año', 'años'], m: ['mes', 'meses'] },
            fr: { y: ['an', 'ans'], m: ['mois', 'mois'] },
            zh: { y: ['年', '年'], m: ['月', '月'] },
            de: { y: ['Jahr', 'Jahre'], m: ['Monat', 'Monate'] },
            ja: { y: ['年', '年'], m: ['ヶ月', 'ヶ月'] },
            ko: { y: ['년', '년'], m: ['개월', '개월'] },
            it: { y: ['anno', 'anni'], m: ['mese', 'mesi'] }
        };
        const l = labels[lang] || labels.pt;
        const parts = [];
        if (period.years > 0) parts.push(`${period.years} ${period.years === 1 ? l.y[0] : l.y[1]}`);
        if (period.months > 0) parts.push(`${period.months} ${period.months === 1 ? l.m[0] : l.m[1]}`);
        return parts.length > 0 ? parts.join(', ') : (lang === 'pt' ? '0 meses' : lang === 'en' ? '0 months' : lang === 'es' ? '0 meses' : lang === 'fr' ? '0 mois' : lang === 'zh' ? '0个月' : lang === 'de' ? '0 Monate' : lang === 'ja' ? '0ヶ月' : lang === 'ko' ? '0개월' : '0 mesi');
    },

    getPeriodText(type, lang) {
        const ongoing = I18n.t('ongoing');
        const now = new Date();
        if (type === 'cargo1') {
            const start = new Date('2026-09-30');
            const period = start > now ? { years: 0, months: 0 } : this.calculatePeriod(start);
            return `30 set de 2026 - ${ongoing} · (${this.formatPeriod(period, lang)})`;
        }
        if (type === 'cargo1_nivel2') {
            const period = this.calculatePeriod('2025-08-01', '2026-09-30');
            return `ago de 2025 a 30 set de 2026 (${this.formatPeriod(period, lang)})`;
        }
        if (type === 'cargo1_anterior') {
            const period = this.calculatePeriod('2020-01-21', '2025-08-01');
            return `21 jan de 2020 a ago de 2025 (${this.formatPeriod(period, lang)})`;
        }
        if (type === 'empresa1') {
            const period = this.calculatePeriod('2020-01-21');
            return `21 jan de 2020 - ${ongoing} · (${this.formatPeriod(period, lang)})`;
        }
        if (type === 'empresa2') {
            const period = this.calculatePeriod('2014-01-01');
            return `Jan/2014 - ${ongoing} · (${this.formatPeriod(period, lang)})`;
        }
        return '';
    }
};

// ==================== UTILITÁRIO DE EMBARALHAMENTO ====================
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// ==================== RENDERIZADORES DAS SEÇÕES ====================
let habilidadesResizeHandler = null;

const Renderer = {
    renderAll() {
        this._safeRender('Sobre', this.renderSobre);
        this._safeRender('Objetivo Áreas', this.renderObjetivoAreas);
        this._safeRender('Educação', this.renderEducacao);
        this._safeRender('Certificações', this.renderCertificacoes);
        this._safeRender('Experiência', this.renderExperiencia);
        this._safeRender('Habilidades', this.renderHabilidades);
        this.initBrandCarousels();
        this.updateTechnologyCarouselLabels();
        document.dispatchEvent(new CustomEvent('renderer:done'));
        ScrollAnimations.refresh();
        this.generateProjectsSchema();
        renderFeed();
        renderStatus();
    },

    initBrandCarousels() {
        const labels = {
            pause: I18n.t('sections.curriculo.experiencia.carousel_pause'),
            play: I18n.t('sections.curriculo.experiencia.carousel_play')
        };

        document.querySelectorAll('.marcas-carousel').forEach(carousel => {
            const track = carousel.querySelector('.marcas-track');
            if (!track) return;

            if (carousel._brandInterval) {
                clearInterval(carousel._brandInterval);
            }

            const toggleButton = carousel.closest('.marcas-trabalhadas')?.querySelector('.marcas-carousel-toggle');
            const originalItems = Array.from(track.children);
            if (originalItems.length === 0) return;

            const loopWidth = track.scrollWidth + parseFloat(getComputedStyle(track).columnGap || 0);
            const cloneItems = () => originalItems.forEach(item => {
                const clone = item.cloneNode(true);
                clone.setAttribute('aria-hidden', 'true');
                clone.querySelectorAll('a, button, [tabindex]').forEach(el => el.setAttribute('tabindex', '-1'));
                track.appendChild(clone);
            });

            while (track.scrollWidth < loopWidth + carousel.clientWidth) {
                cloneItems();
            }

            carousel.scrollLeft = Math.random() * loopWidth;

            const speed = 0.35 + Math.random() * 0.5;
            const setPlaybackState = isPlaying => {
                if (carousel._brandInterval !== null) {
                    clearInterval(carousel._brandInterval);
                    carousel._brandInterval = null;
                }
                carousel._brandPlaying = isPlaying;

                if (isPlaying) {
                    carousel._brandInterval = setInterval(() => {
                        carousel.scrollLeft += speed;
                        if (carousel.scrollLeft >= loopWidth) carousel.scrollLeft -= loopWidth;
                    }, 18);
                }

                if (toggleButton) {
                    const icon = toggleButton.querySelector('i');
                    if (icon) icon.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
                    const label = isPlaying ? labels.pause : labels.play;
                    toggleButton.setAttribute('aria-label', label);
                    toggleButton.title = label;
                }
            };

            setPlaybackState(true);
            if (toggleButton) {
                toggleButton.addEventListener('click', () => setPlaybackState(!carousel._brandPlaying));
            }
        });
    },

    updateTechnologyCarouselLabels() {
        const labels = {
            pause: I18n.t('sections.curriculo.experiencia.carousel_pause'),
            play: I18n.t('sections.curriculo.experiencia.carousel_play')
        };

        document.querySelectorAll('.tecnologia-categoria').forEach(category => {
            const carousel = category.querySelector('.tecnologia-icons');
            const button = category.querySelector('.tecnologia-carousel-toggle');
            if (!carousel?._technologyInitialized || !button) return;

            const label = carousel._technologyPlaying ? labels.pause : labels.play;
            button.setAttribute('aria-label', label);
            button.title = label;
        });
    },

    initTechnologyCarousels() {
        const labels = {
            pause: I18n.t('sections.curriculo.experiencia.carousel_pause'),
            play: I18n.t('sections.curriculo.experiencia.carousel_play')
        };

        document.querySelectorAll('.tecnologia-categoria').forEach(category => {
            const carousel = category.querySelector('.tecnologia-icons');
            const toggleButton = category.querySelector('.tecnologia-carousel-toggle');
            if (!carousel || !toggleButton || carousel._technologyInitialized) return;

            const originalItems = Array.from(carousel.children);
            if (originalItems.length === 0) return;

            carousel._technologyInitialized = true;
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            let direction = 1;

            const speed = 0.35 + Math.random() * 0.5;
            const setPlaybackState = isPlaying => {
                if (carousel._technologyInterval) {
                    clearInterval(carousel._technologyInterval);
                    carousel._technologyInterval = null;
                }
                const maxScroll = carousel.scrollWidth - carousel.clientWidth;
                isPlaying = isPlaying && maxScroll > 1;
                carousel._technologyPlaying = isPlaying;
                toggleButton.disabled = maxScroll <= 1;

                if (isPlaying) {
                    carousel._technologyInterval = setInterval(() => {
                        const currentMaxScroll = carousel.scrollWidth - carousel.clientWidth;
                        if (currentMaxScroll <= 1) {
                            setPlaybackState(false);
                            return;
                        }

                        const nextScroll = carousel.scrollLeft + speed * direction;
                        if (nextScroll >= currentMaxScroll) {
                            carousel.scrollLeft = currentMaxScroll;
                            direction = -1;
                        } else if (nextScroll <= 0) {
                            carousel.scrollLeft = 0;
                            direction = 1;
                        } else {
                            carousel.scrollLeft = nextScroll;
                        }
                    }, 18);
                }

                const icon = toggleButton.querySelector('i');
                if (icon) icon.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
                const label = isPlaying ? labels.pause : labels.play;
                toggleButton.setAttribute('aria-label', label);
                toggleButton.title = label;
            };

            setPlaybackState(!prefersReducedMotion);
            toggleButton.addEventListener('click', () => setPlaybackState(!carousel._technologyPlaying));
        });
    },

    _safeRender(sectionName, renderFn) {
        try {
            renderFn.call(this);
        } catch (error) {
            console.error(`Erro ao renderizar seção ${sectionName}:`, error);
        }
    },

    renderSobre() {
        const container = document.getElementById('sobre-grid');
        if (!container) return;
        const cards = I18n.t('sections.sobre.cards');
        if (!Array.isArray(cards) || cards.length === 0) {
            container.innerHTML = '<div class="error-message">Erro ao carregar dados da seção "Sobre".</div>';
            return;
        }
        container.innerHTML = cards.map(card => `
            <article class="sobre-card">
                <div class="sobre-card-header">
                    <div class="sobre-icon"><i class="fas fa-${card.icon || 'user'}"></i></div>
                    <h3 class="sobre-card-title">${card.title || ''}</h3>
                </div>
                <div class="sobre-card-body"><p>${card.text || ''}</p></div>
            </article>
        `).join('');
    },

    renderObjetivoAreas() {
        const container = document.getElementById('objetivo-grid');
        if (!container) return;
        const areas = I18n.t('sections.curriculo.objetivo.areas');
        if (!Array.isArray(areas) || areas.length === 0) {
            container.innerHTML = '';
            return;
        }
        container.innerHTML = areas.map(area => `
            <div class="objetivo-area">
                <div class="objetivo-area-icon"><i class="fas fa-${area.icon || 'rocket'}"></i></div>
                <h4 class="objetivo-area-title">${area.title || ''}</h4>
                <p class="objetivo-area-text">${area.text || ''}</p>
            </div>
        `).join('');
    },

    renderEducacao() {
        const container = document.getElementById('timeline-educacao');
        if (!container) return;
        const items = I18n.t('sections.curriculo.educacao.items');
        if (!Array.isArray(items) || items.length === 0) {
            container.innerHTML = '<div class="error-message">Erro ao carregar dados de educação.</div>';
            return;
        }

        container.innerHTML = items.map(item => {
            if (item.progress) {
                const progress = item.progress;
                const completed = progress.completed;
                const total = progress.total;
                const percentage = (completed / total) * 100;
                const labelText = progress.label.replace('{completed}', completed).replace('{total}', total);

                return `
                <div class="timeline-item">
                    <div class="timeline-marker"></div>
                    <div class="timeline-content">
                        <time class="timeline-date">${item.date || ''}</time>
                        <h4 class="timeline-title">${item.title || ''}</h4>
                        <p class="timeline-subtitle">${item.institution || ''}</p>
                        <div class="progress-container">
                            <div class="progress-header">
                                <span class="progress-label">${labelText}</span>
                                <span class="progress-percentage">${percentage.toFixed(2)}%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="--target-width: ${percentage}%; width: 0;"></div>
                            </div>
                            ${progress.semesterText ? `
                            <div class="progress-footer">
                                <span class="semester-badge">${progress.semesterText}</span>
                                ${item.referral ? `<a href="${item.referral.link}" target="_blank" rel="noopener noreferrer" class="referral-link" aria-label="${item.referral.text}"><i class="fas fa-external-link-alt"></i> ${item.referral.text}</a>` : ''}
                            </div>` : ''}
                            ${item.referral ? `
                            <div class="referral-details">
                                ${item.referral.code ? `
                                <div class="referral-code">
                                    <span class="referral-code-label">
                                        <i class="fas fa-graduation-cap" aria-hidden="true"></i>
                                        ${item.referral.codeLabel || 'Código para Pós-graduação:'}
                                    </span>
                                    <span class="referral-code-box" aria-label="${item.referral.code}">${item.referral.code}</span>
                                    <button type="button" class="referral-copy-button" data-referral-code="${item.referral.code}" aria-label="${item.referral.copy || 'Copiar código'}">
                                        <i class="fas fa-copy"></i>
                                        <span>${item.referral.copy || 'Copiar código'}</span>
                                    </button>
                                </div>` : ''}
                            </div>` : ''}
                        </div>
                    </div>
                </div>
                `;
            } else {
                const statusArray = Array.isArray(item.status) ? item.status : [];
                return `
                <div class="timeline-item">
                    <div class="timeline-marker"></div>
                    <div class="timeline-content">
                        <time class="timeline-date">${item.date || ''}</time>
                        <h4 class="timeline-title">${item.title || ''}</h4>
                        <p class="timeline-subtitle">${item.institution || ''}</p>
                        <div class="status-container">
                            ${statusArray.map(s => {
                    const lower = s.toLowerCase();
                    const isCompleted = lower.includes('concluído') || lower.includes('completed') || lower.includes('completado') || lower.includes('terminé') || lower.includes('完成') || lower.includes('abgeschlossen') || lower.includes('修了') || lower.includes('완료') || lower.includes('completato');
                    return `<span class="status-badge ${isCompleted ? 'status-concluido' : 'status-andamento'}">${s}</span>`;
                }).join('')}
                        </div>
                    </div>
                </div>
                `;
            }
        }).join('');

        if (!container._hasReferralCopyListener) {
            container.addEventListener('click', async (event) => {
                const button = event.target.closest('.referral-copy-button');
                if (!button) return;

                const code = button.dataset.referralCode;
                if (!code) return;

                try {
                    if (navigator.clipboard && window.isSecureContext) {
                        await navigator.clipboard.writeText(code);
                    } else {
                        const textArea = document.createElement('textarea');
                        textArea.value = code;
                        document.body.appendChild(textArea);
                        textArea.select();
                        document.execCommand('copy');
                        document.body.removeChild(textArea);
                    }

                    const originalHTML = button.innerHTML;
                    const currentItem = items.find(item => item.referral && item.referral.code === code);
                    const successText = currentItem?.referral?.copied || 'Código copiado';
                    button.innerHTML = `<i class="fas fa-check"></i> ${successText}`;
                    setTimeout(() => {
                        button.innerHTML = originalHTML;
                    }, 2000);
                } catch (error) {
                    console.error('Erro ao copiar código da indicação:', error);
                }
            });
            container._hasReferralCopyListener = true;
        }
    },

    renderCertificacoes() {
        const container = document.getElementById('certificacoes-list');
        if (!container) return;

        const items = I18n.t('sections.curriculo.certificacoes.items');
        if (!Array.isArray(items) || items.length === 0) {
            container.innerHTML = '';
            return;
        }

        container.innerHTML = items.map(item => `
            <article class="certificacao-card">
                <div class="certificacao-icon" aria-hidden="true">
                    <i class="fas fa-award"></i>
                </div>
                <div class="certificacao-content">
                    <h4 class="certificacao-title">${escapeHtml(item.title || '')}</h4>
                    <p class="certificacao-issuer">${escapeHtml(item.issuer || '')}</p>
                    <div class="certificacao-meta">
                        <span><i class="fas fa-clock" aria-hidden="true"></i> ${escapeHtml(item.hours || '')}</span>
                        <span><i class="fas fa-calendar-days" aria-hidden="true"></i> ${escapeHtml(item.period || '')}</span>
                    </div>
                </div>
                ${item.link ? `
                <a href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer" class="certificacao-link">
                    <i class="fas fa-external-link-alt" aria-hidden="true"></i>
                    <span>${escapeHtml(item.view || 'Ver certificado')}</span>
                </a>` : ''}
            </article>
        `).join('');
    },

    renderExperiencia() {
        const container = document.getElementById('experiencia-lista');
        if (!container) return;
        const items = I18n.t('sections.curriculo.experiencia.items');
        if (!Array.isArray(items) || items.length === 0) {
            container.innerHTML = '<div class="error-message">Erro ao carregar dados de experiência.</div>';
            return;
        }

        const lang = AppState.currentLang;

        container.innerHTML = items.map(exp => {
            if (!exp || typeof exp !== 'object') return '';

            let companyPeriod = '';
            const company = exp.company || '';
            if (company.includes('Vanelise')) {
                companyPeriod = ExperienceCalc.getPeriodText('empresa1', lang);
            } else if (company.includes('Autônomo') || company.includes('Self-employed') || company.includes('Autónomo') || company.includes('Auto-entrepreneur') || company.includes('自由职业') || company.includes('Selbstständig') || company.includes('フリーランス') || company.includes('프리랜서') || company.includes('Freelance')) {
                companyPeriod = ExperienceCalc.getPeriodText('empresa2', lang);
            } else {
                companyPeriod = exp.period || '';
            }

            const positions = Array.isArray(exp.positions) ? exp.positions : [];
            const brands = Array.isArray(exp.brands) ? shuffleArray([...exp.brands]) : [];
            const hasBrands = brands.length > 0;

            return `
            <div class="experiencia-item">
                <div class="experiencia-header">
                    <div class="experiencia-header-row">
                        <h4 class="experiencia-empresa">${company}</h4>
                    </div>
                    ${companyPeriod ? `<div class="experiencia-periodo"><span class="periodo-detalhes">${companyPeriod}</span></div>` : ''}
                </div>

                ${hasBrands ? `
                    <div class="marcas-trabalhadas">
                        <div class="marcas-header">
                            <span class="marcas-label"><i class="fas fa-tags"></i> ${I18n.t('sections.curriculo.experiencia.brand_button')}</span>
                            <span class="marcas-count">${I18n.t('sections.curriculo.experiencia.brands_count', { count: brands.length })}</span>
                        </div>
                        <div class="marcas-carousel" aria-label="Marcas que trabalhei">
                            <div class="marcas-track">
                                ${brands.map(brand => {
                                    const url = brand.url || '#';
                                    const hasLink = url && url !== '#';
                                    return `
                                        <a href="${url}" target="_blank" rel="noopener noreferrer" class="marca-item" aria-label="${brand.name}">
                                            <img src="${brand.logo || ''}" alt="${brand.name}" class="marca-logo" loading="lazy" onerror="this.onerror=null; this.remove();">
                                            <span>${brand.name}</span>
                                        </a>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                        <div class="marcas-carousel-controls">
                            <button type="button" class="marcas-carousel-toggle" aria-label="Pausar carrossel" title="Pausar carrossel">
                                <i class="fas fa-pause" aria-hidden="true"></i>
                            </button>
                        </div>
                    </div>
                ` : ''}

                <div class="experiencia-cargos">
                    ${positions.map((pos, idx) => {
                if (!pos || typeof pos !== 'object') return '';
                let posPeriod = pos.period || '';
                if (company.includes('Vanelise')) {
                    if (idx === 0) posPeriod = ExperienceCalc.getPeriodText('cargo1', lang);
                    else if (idx === 1) posPeriod = ExperienceCalc.getPeriodText('cargo1_nivel2', lang);
                    else if (idx === 2) posPeriod = ExperienceCalc.getPeriodText('cargo1_anterior', lang);
                }
                const responsibilities = Array.isArray(pos.responsibilities) ? pos.responsibilities : [];
                return `
                    <div class="experiencia-cargo">
                        <h5 class="cargo-title">${pos.title || ''}</h5>
                        ${posPeriod ? `<div class="cargo-periodo"><span class="periodo-detalhes">${posPeriod}</span></div>` : ''}
                        <ul class="cargo-responsabilidades">
                            ${responsibilities.map(r => `<li>${r}</li>`).join('')}
                        </ul>
                    </div>
                `}).join('')}
                </div>
            </div>
        `}).join('');
    },

    renderHabilidades() {
        const container = document.getElementById('habilidades-grid');
        if (!container) return;
        const tecnicas = I18n.t('sections.curriculo.habilidades.tecnicas');
        const interpessoais = I18n.t('sections.curriculo.habilidades.interpessoais');
        if (!tecnicas || !interpessoais || !Array.isArray(tecnicas.items) || !Array.isArray(interpessoais.items)) {
            container.innerHTML = '<div class="error-message">Erro ao carregar habilidades.</div>';
            return;
        }

        const shuffledTecnicas = shuffleArray([...tecnicas.items]);
        const shuffledInterpessoais = shuffleArray([...interpessoais.items]);
        container.innerHTML = `
            <div class="habilidades-categoria habilidades-tecnicas">
                <h4 class="habilidades-categoria-title"><i class="fas fa-code"></i> ${tecnicas.title || ''}</h4>
                <div class="habilidades-lista" id="habilidades-tecnicas-lista">
                    ${shuffledTecnicas.map(item => `<span class="habilidade-tag">${item}</span>`).join('')}
                </div>
                <div class="habilidades-load-more-wrap" hidden>
                    <button type="button" class="btn btn-secondary habilidades-load-more" aria-controls="habilidades-tecnicas-lista" aria-expanded="false">
                        <i class="fas fa-plus" aria-hidden="true"></i>
                        <span data-i18n="sections.projetos.load_more">${I18n.t('sections.projetos.load_more')}</span>
                    </button>
                </div>
            </div>
            <div class="habilidades-categoria">
                <h4 class="habilidades-categoria-title"><i class="fas fa-users"></i> ${interpessoais.title || ''}</h4>
                <div class="habilidades-lista">${shuffledInterpessoais.map(item => `<span class="habilidade-tag">${item}</span>`).join('')}</div>
            </div>
        `;

        if (habilidadesResizeHandler) {
            window.removeEventListener('resize', habilidadesResizeHandler);
        }

        const technicalSkills = Array.from(container.querySelectorAll('.habilidades-tecnicas .habilidade-tag'));
        const loadMoreWrap = container.querySelector('.habilidades-load-more-wrap');
        const loadMoreButton = container.querySelector('.habilidades-load-more');
        let expanded = false;
        const updateVisibleSkills = () => {
            if (expanded) return;

            technicalSkills.forEach(skill => {
                skill.hidden = false;
            });
            const rowTops = [...new Set(technicalSkills.map(skill => skill.offsetTop))];
            const fifthRowTop = rowTops[4];
            const hasMoreSkills = fifthRowTop !== undefined;

            if (hasMoreSkills) {
                technicalSkills.forEach(skill => {
                    skill.hidden = skill.offsetTop >= fifthRowTop;
                });
            }
            loadMoreWrap.hidden = !hasMoreSkills;
        };

        updateVisibleSkills();
        let resizeFrame = null;
        habilidadesResizeHandler = () => {
            if (resizeFrame !== null) return;
            resizeFrame = requestAnimationFrame(() => {
                resizeFrame = null;
                updateVisibleSkills();
            });
        };
        window.addEventListener('resize', habilidadesResizeHandler);

        loadMoreButton.addEventListener('click', () => {
            expanded = true;
            technicalSkills.forEach(skill => {
                skill.hidden = false;
            });
            loadMoreButton.setAttribute('aria-expanded', 'true');
            loadMoreWrap.remove();
            window.removeEventListener('resize', habilidadesResizeHandler);
            habilidadesResizeHandler = null;
        });
    },

    generateProjectsSchema() {
        const projects = I18n.t('sections.projetos.cards');
        if (!Array.isArray(projects)) return;

        const itemList = {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Projetos de Leandro Stanger",
            "description": "Lista de projetos desenvolvidos por Leandro Stanger",
            "numberOfItems": projects.length,
            "itemListElement": projects.map((project, index) => ({
                "@type": "ListItem",
                "position": index + 1,
                "item": {
                    "@type": "CreativeWork",
                    "name": project.title,
                    "description": project.desc,
                    "url": project.downloadLink || project.demoLink || project.codeLink,
                    "keywords": project.tags.join(', ')
                }
            }))
        };

        const oldScript = document.getElementById('schema-projects');
        if (oldScript) oldScript.remove();

        const script = document.createElement('script');
        script.id = 'schema-projects';
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(itemList);
        document.head.appendChild(script);
    }
};

// ==================== FEED COM ORDENAÇÃO, PAGINAÇÃO E TRADUÇÃO ====================
let feedRemainingItems = [];

function renderFeed() {
    const container = document.getElementById('feed-container');
    if (!container) return;

    const items = I18n.t('sections.feed.items');
    if (!Array.isArray(items) || items.length === 0) {
        container.innerHTML = '<p style="color:var(--color-gray); text-align:center; padding:1rem;">Nenhum item no feed.</p>';
        const btn = document.getElementById('load-more-feed');
        if (btn) btn.style.display = 'none';
        return;
    }

    function parseDate(dateStr) {
        const isEnglish = AppState.currentLang === 'en';
        const match = isEnglish
            ? dateStr.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/)
            : dateStr.match(/(\d{1,2})[./](\d{1,2})[./](\d{4})/);
        if (match) {
            const day = parseInt(isEnglish ? match[2] : match[1], 10);
            const month = parseInt(isEnglish ? match[1] : match[2], 10) - 1;
            const year = parseInt(match[3], 10);
            return new Date(year, month, day);
        }
        const localizedMatch = dateStr.match(/(\d{4})[年년]\s*(\d{1,2})[月월]\s*(\d{1,2})日?/);
        if (localizedMatch) {
            return new Date(
                parseInt(localizedMatch[1], 10),
                parseInt(localizedMatch[2], 10) - 1,
                parseInt(localizedMatch[3], 10)
            );
        }
        return new Date(0);
    }

    const sortedItems = [...items].sort((a, b) => {
        const dateA = parseDate(a.date);
        const dateB = parseDate(b.date);
        return dateB - dateA;
    });

    const initialItems = sortedItems.slice(0, 2);
    feedRemainingItems = sortedItems.slice(2);

    let html = '';
    initialItems.forEach(item => {
        html += `
            <div class="feed-item" style="background:var(--color-dark-800); border-radius:var(--radius-lg); padding:1.5rem; margin-bottom:1rem; border-left:4px solid var(--color-primary);">
                <h4 style="color:var(--color-light);">
                    <i class="fas fa-rocket" style="color:var(--color-primary); margin-right:0.5rem;"></i>
                    ${item.title}
                </h4>
                <p style="color:var(--color-gray);">${item.text}</p>
                <small style="color:var(--color-gray-dark);">${item.date}</small>
            </div>
        `;
    });
    container.innerHTML = html;

    const loadMoreBtn = document.getElementById('load-more-feed');
    if (!loadMoreBtn) return;

    if (feedRemainingItems.length > 0) {
        loadMoreBtn.style.display = 'inline-flex';
        const loadMoreText = I18n.t('sections.feed.load_more');
        loadMoreBtn.innerHTML = `<i class="fas fa-plus"></i> ${loadMoreText}`;
        loadMoreBtn.onclick = function() {
            const container = document.getElementById('feed-container');
            if (!container || feedRemainingItems.length === 0) return;

            let html = '';
            feedRemainingItems.forEach(item => {
                html += `
                    <div class="feed-item" style="background:var(--color-dark-800); border-radius:var(--radius-lg); padding:1.5rem; margin-bottom:1rem; border-left:4px solid var(--color-accent);">
                        <h4 style="color:var(--color-light);">
                            <i class="fas fa-star" style="color:var(--color-accent); margin-right:0.5rem;"></i>
                            ${item.title}
                        </h4>
                        <p style="color:var(--color-gray);">${item.text}</p>
                        <small style="color:var(--color-gray-dark);">${item.date}</small>
                    </div>
                `;
            });
            container.insertAdjacentHTML('beforeend', html);
            feedRemainingItems = [];
            loadMoreBtn.style.display = 'none';
        };
    } else {
        loadMoreBtn.style.display = 'none';
        loadMoreBtn.onclick = null;
    }
}

function renderStatus() {
    const container = document.getElementById('status-container');
    if (!container) return;
    const label = I18n.t('sections.status.label');
    const statusText = I18n.t('sections.status.online');
    const now = new Date();
    const time = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    container.innerHTML = `
        <div class="status-card" style="display:inline-flex; align-items:center; gap:0.5rem; background:var(--color-dark-800); padding:0.3rem 1rem; border-radius:var(--radius-full); border:1px solid var(--color-dark-700); font-size:var(--text-sm);">
            <i class="fas fa-check-circle" style="color: var(--color-success); font-size:1rem; animation: pulse-icon 2s ease-in-out infinite;"></i>
            <span style="font-weight: 600; color: var(--color-light);">${label}</span>
            <span style="color: var(--color-primary-light);">${statusText}</span>
            <small style="color: var(--color-gray); margin-left: 0.25rem;">· ${time}</small>
        </div>
    `;
}

// ==================== MODAL DE MARCAS ====================
function openBrandsModal(brands) {
    const modal = document.getElementById('modal-marcas');
    const list = document.getElementById('brands-list');
    if (!modal || !list) return;

    if (!Array.isArray(brands) || brands.length === 0) {
        list.innerHTML = '<li class="brand-item" style="grid-column:1/-1; text-align:center; color:var(--color-gray);">Nenhuma marca encontrada.</li>';
    } else {
        const shuffledBrands = shuffleArray([...brands]);
        list.innerHTML = shuffledBrands.map(brand => {
            const url = brand.url || '#';
            const hasLink = url && url !== '#';
            if (hasLink) {
                return `
                    <li class="brand-item">
                        <a href="${url}" target="_blank" rel="noopener noreferrer" class="brand-link">
                            <img src="${brand.logo || ''}" alt="${brand.name}" class="brand-logo" loading="lazy" onerror="this.onerror=null; this.remove();">
                            <span>${brand.name}</span>
                        </a>
                    </li>
                `;
            } else {
                return `
                    <li class="brand-item">
                        <img src="${brand.logo || ''}" alt="${brand.name}" class="brand-logo" loading="lazy" onerror="this.onerror=null; this.remove();">
                        <span>${brand.name}</span>
                    </li>
                `;
            }
        }).join('');
    }

    modal.style.display = 'flex';
    document.body.classList.add('modal-open');
}

// ==================== COMPONENTE DE PROJETOS (COM FILTROS E PAGINAÇÃO) ====================
class ProjectsSearch {
    constructor() {
        this.input = document.getElementById('busca-projetos');
        this.grid = document.getElementById('projetos-grid');
        this.noResults = document.getElementById('nenhum-resultado');
        this.counter = document.getElementById('contador-projetos');
        this.loadMoreContainer = document.getElementById('projetos-load-more-container');
        this.allProjectsData = [];
        this.currentCategory = 'todos';
        this.itemsPerPage = 8;
        this.currentVisible = this.itemsPerPage;
        this.filteredProjects = [];
        this.loadMoreBtn = null;

        if (!this.input || !this.grid) {
            console.warn('Elementos de busca não encontrados');
            return;
        }

        this.projects = [];
        this.init();
    }

    init() {
        this.input.addEventListener('input', () => {
            this.currentVisible = this.itemsPerPage;
            this.filter();
        });
        AppState.subscribe(() => {
            this.currentVisible = this.itemsPerPage;
            this.render();
        });
        this.render();
        this.setupFilters();
    }

    setupFilters() {
        const filters = document.querySelectorAll('.btn-filtro');
        filters.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const categoria = btn.dataset.filtro || 'todos';
                this.currentVisible = this.itemsPerPage;
                this.setCategory(categoria);
            });
        });
    }

    setCategory(categoria) {
        this.currentCategory = categoria;
        document.querySelectorAll('.btn-filtro').forEach(b => {
            b.classList.toggle('active', b.dataset.filtro === categoria);
        });
        this.filter();
    }

    render() {
        const cardsData = I18n.t('sections.projetos.cards');
        if (!Array.isArray(cardsData) || cardsData.length === 0) {
            console.log('Nenhum projeto encontrado nos dados.');
            this.grid.innerHTML = '';
            this.updateLoadMoreButton(0);
            return;
        }

        this.allProjectsData = shuffleArray([...cardsData]);

        const codeLabel = I18n.t('sections.projetos.code');
        const demoLabel = I18n.t('sections.projetos.demo');
        const downloadLabel = I18n.t('sections.projetos.download');

        this.grid.innerHTML = this.allProjectsData.map(p => {
            const tagsStr = (p.tags || []).map(t => t.toLowerCase()).join(',');
            return `
            <article class="projeto-card" data-tags="${tagsStr}">
                <header class="projeto-header">
                    <h3 class="projeto-title">${p.title || ''}</h3>
                    <p class="projeto-descricao">${p.desc || ''}</p>
                </header>
                <div class="projeto-tags">${(p.tags || []).map(t => `<span class="tag">${t}</span>`).join('')}</div>
                <footer class="projeto-actions">
                    <a href="${p.codeLink || '#'}" target="_blank" rel="noopener noreferrer" class="btn btn-projeto"><i class="fas fa-code"></i> ${codeLabel}</a>
                    ${p.downloadLink ? `<a href="${p.downloadLink}" target="_blank" rel="noopener noreferrer" class="btn btn-projeto-secundario"><i class="fas fa-download"></i> ${downloadLabel || 'Download'}</a>` : ''}
                    ${p.demoLink ? `<a href="${p.demoLink}" target="_blank" rel="noopener noreferrer" class="btn btn-projeto-secundario"><i class="fas fa-external-link-alt"></i> ${demoLabel}</a>` : ''}
                </footer>
            </article>
        `}).join('');

        this.projects = Array.from(this.grid.children);
        this.projects.forEach(p => {
            p.classList.remove('hidden', 'entrance');
            p.style.removeProperty('--delay');
        });
        this.currentVisible = this.itemsPerPage;
        this.filter();
    }

    matchesKeyword(tag, keyword) {
        const regex = new RegExp('\\b' + keyword + '\\b', 'i');
        return regex.test(tag);
    }

    filter() {
        const term = this.input.value.trim().toLowerCase();
        const category = this.currentCategory;
        let visibleCount = 0;

        const categoryMap = {
            'frontend': ['html', 'css', 'javascript', 'html5', 'css3', 'web', 'ui', 'ux', 'responsive', 'front-end'],
            'backend': ['java', 'c', 'sql', 'database', 'api', 'server', 'node.js', 'gcc', 'jdk', 'javac', 'jvm', 'banco de dados', 'backend'],
            'fullstack': ['html', 'css', 'javascript', 'java', 'c', 'sql', 'api', 'node.js'],
            'banco_dados': ['sql', 'database', 'mysql', 'mariadb', 'postgresql', 'sqlite', 'mongodb', 'nosql', 'banco de dados', 'databricks', 'azure data studio']
        };

        // Remove animação de entrada para todos
        this.projects.forEach(card => {
            card.classList.remove('entrance');
        });

        // Aplica filtros e marca hidden
        this.projects.forEach(card => {
            const tags = card.dataset.tags ? card.dataset.tags.split(',') : [];
            let categoryMatch = false;

            if (category === 'todos') {
                categoryMatch = true;
            } else if (category === 'fullstack') {
                const hasFrontend = tags.some(t => categoryMap.frontend.some(kw => this.matchesKeyword(t, kw)));
                const hasBackend = tags.some(t => categoryMap.backend.some(kw => this.matchesKeyword(t, kw)));
                categoryMatch = hasFrontend && hasBackend;
            } else {
                const keywords = categoryMap[category] || [];
                categoryMatch = tags.some(t => keywords.some(kw => this.matchesKeyword(t, kw)));
            }

            const text = card.innerText.toLowerCase();
            let textMatch = term === '' || text.includes(term);

            const match = categoryMatch && textMatch;

            if (!match) {
                card.classList.add('hidden');
            } else {
                card.classList.remove('hidden');
                visibleCount++;
            }
        });

        // Armazena os cards filtrados (visíveis)
        this.filteredProjects = this.projects.filter(c => !c.classList.contains('hidden'));

        // Aplica paginação: mostra apenas os primeiros `currentVisible` itens filtrados
        this.filteredProjects.forEach((card, index) => {
            if (index < this.currentVisible) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });

        // Atualiza contador
        if (this.counter) {
            const foundText = I18n.t('sections.projetos.found');
            this.counter.textContent = `${this.filteredProjects.length} ${foundText}`;
        }

        // Mostra/oculta "nenhum resultado"
        if (this.noResults) {
            this.noResults.style.display = this.filteredProjects.length === 0 ? 'block' : 'none';
        }

        // Gerencia o botão "Ver mais"
        this.updateLoadMoreButton(this.filteredProjects.length);

        // Anima os cards visíveis (entrance)
        if (this.filteredProjects.length > 0) {
            requestAnimationFrame(() => {
                const visibleCards = this.projects.filter(c => !c.classList.contains('hidden'));
                visibleCards.forEach((card, index) => {
                    card.style.setProperty('--delay', `${index * 0.05}s`);
                    card.classList.add('entrance');
                });
            });
        }
    }

    updateLoadMoreButton(totalFiltered) {
        if (!this.loadMoreContainer) return;

        // Remove botão existente
        if (this.loadMoreBtn) {
            this.loadMoreBtn.remove();
            this.loadMoreBtn = null;
        }

        // Se o total filtrado for maior que o que já está visível, exibe o botão
        if (totalFiltered > this.currentVisible) {
            const btn = document.createElement('button');
            btn.className = 'btn btn-secondary';
            btn.innerHTML = `<i class="fas fa-plus"></i> ${I18n.t('sections.projetos.load_more')}`;
            btn.addEventListener('click', () => {
                this.currentVisible += this.itemsPerPage;
                this.filter();
            });
            this.loadMoreContainer.appendChild(btn);
            this.loadMoreBtn = btn;
        }
    }
}

// ==================== ANIMAÇÕES DE SCROLL (OTIMIZADAS) ====================
const ScrollAnimations = {
    observer: null,

    init() {
        if (this.observer) return;
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this._createObserver());
        } else {
            this._createObserver();
        }
    },

    _createObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    this.observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        this.observeAll();
    },

    observeAll() {
        if (!this.observer) {
            this._createObserver();
            return;
        }
        const targets = document.querySelectorAll(
            'section, .timeline-item, .experiencia-item, .sobre-card, .projeto-card, .objetivo-area, .habilidades-categoria, .tecnologia-categoria, .contato-link'
        );
        if (!targets.length) return;
        targets.forEach(el => {
            if (!el.classList.contains('visible')) {
                this.observer.observe(el);
            }
        });
    },

    refresh() {
        if (this.observer) {
            this.observer.disconnect();
            this._createObserver();
        } else {
            this.init();
        }
    }
};

ScrollAnimations.init();

// ==================== UTILITÁRIOS ====================
function updateCurrentYear() {
    const el = document.getElementById('mostrarAnoAtual');
    if (el) el.textContent = new Date().getFullYear();
}

function initTypewriter() {
    const el = document.getElementById('typewriter');
    if (!el) return;

    const originalText = el.textContent;
    el.textContent = '';

    let i = 0;
    const delayBase = 120;
    const delayPunctuation = 200;
    const delaySpace = 80;

    function typeNext() {
        if (i < originalText.length) {
            const char = originalText.charAt(i);
            el.textContent += char;

            let nextDelay = delayBase;
            if (char.match(/[.,!?;:]/)) {
                nextDelay = delayPunctuation;
            } else if (char === ' ') {
                nextDelay = delaySpace;
            }

            i++;
            setTimeout(typeNext, nextDelay);
        }
    }

    setTimeout(typeNext, 500);
}

function initSmoothScroll() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(a.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
        });
    });
}

function initBackToTop() {
    const btn = document.querySelector('.btn-back-top');
    if (!btn) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

    btn.classList.add('hidden');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.classList.remove('hidden');
        } else {
            btn.classList.add('hidden');
        }
    });

    btn.addEventListener('click', e => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: scrollBehavior });
    });
}

function initShareWidget() {
    const widget = document.getElementById('share-widget');
    const toggle = document.getElementById('share-toggle');
    const menu = document.getElementById('share-menu');
    const nativeButton = document.getElementById('share-native');
    const copyButton = document.getElementById('share-copy');
    const status = document.getElementById('share-status');
    const currentSection = document.getElementById('share-current-section');
    const sections = ['sobre', 'curriculo', 'tecnologias', 'projetos', 'contato', 'doacoes', 'feed']
        .map(id => document.getElementById(id))
        .filter(Boolean);
    if (!widget || !menu || !sections.length) return;

    let activeTrigger = null;

    sections.forEach(section => {
        const title = section.querySelector('.section-title');
        if (!title || section.querySelector('[data-share-section]')) return;

        const row = document.createElement('div');
        row.className = 'section-title-row';
        const button = document.createElement('button');
        button.className = 'section-share-button';
        button.type = 'button';
        button.dataset.shareSection = section.id;
        button.dataset.i18nAriaLabel = 'share.button';
        button.dataset.i18nTitle = 'share.button';
        button.setAttribute('aria-label', I18n.t('share.button'));
        button.title = I18n.t('share.button');
        const icon = document.createElement('i');
        icon.className = 'fas fa-share-nodes';
        icon.setAttribute('aria-hidden', 'true');
        const label = document.createElement('span');
        label.dataset.i18n = 'share.button';
        label.textContent = I18n.t('share.button');
        button.append(icon, label);
        title.parentNode.insertBefore(row, title);
        row.append(title, button);
    });

    nativeButton.hidden = typeof navigator.share !== 'function';

    const updateShareTargets = (sectionId) => {
        const threshold = window.innerHeight * 0.4;
        const visibleSection = sections.filter(section => section.getBoundingClientRect().top <= threshold).at(-1);
        const activeSection = sections.find(section => section.id === sectionId) || visibleSection || sections[0];
        const title = activeSection.querySelector('h2')?.innerText.trim() || document.title;
        const url = new URL(window.location.href);
        url.hash = activeSection.id;
        const shareUrl = url.toString();
        const text = `${title} | ${document.title}`;

        currentSection.textContent = title;
        document.getElementById('share-whatsapp').href = `https://wa.me/?text=${encodeURIComponent(`${text} ${shareUrl}`)}`;
        document.getElementById('share-linkedin').href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
        document.getElementById('share-facebook').href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        document.getElementById('share-x').href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`;
        document.getElementById('share-email').href = `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(shareUrl)}`;
        copyButton.dataset.shareUrl = shareUrl;
        nativeButton.dataset.shareUrl = shareUrl;
        nativeButton.dataset.shareTitle = title;
    };

    const closeMenu = () => {
        menu.hidden = true;
        toggle?.setAttribute('aria-expanded', 'false');
        activeTrigger?.setAttribute('aria-expanded', 'false');
        activeTrigger = null;
    };

    const positionMenu = trigger => {
        const triggerRect = trigger.getBoundingClientRect();
        const menuHeight = menu.offsetHeight;
        const menuWidth = menu.offsetWidth;
        const belowTop = triggerRect.bottom + 8;
        const top = belowTop + menuHeight <= window.innerHeight - 8
            ? belowTop
            : Math.max(8, triggerRect.top - menuHeight - 8);
        const right = Math.min(
            Math.max(8, window.innerWidth - triggerRect.right),
            window.innerWidth - menuWidth - 8
        );
        menu.style.top = `${top}px`;
        menu.style.right = `${right}px`;
    };

    const openMenu = (trigger, sectionId) => {
        if (!menu.hidden && activeTrigger === trigger) {
            closeMenu();
            return;
        }

        updateShareTargets(sectionId);
        activeTrigger?.setAttribute('aria-expanded', 'false');
        activeTrigger = trigger;
        activeTrigger.setAttribute('aria-expanded', 'true');
        toggle?.setAttribute('aria-expanded', String(trigger === toggle));
        menu.hidden = false;
        positionMenu(trigger);
    };

    toggle?.addEventListener('click', () => openMenu(toggle));
    document.querySelectorAll('[data-share-section]').forEach(button => {
        button.setAttribute('aria-expanded', 'false');
        button.addEventListener('click', () => openMenu(button, button.dataset.shareSection));
    });

    copyButton.addEventListener('click', async () => {
        const shareUrl = copyButton.dataset.shareUrl;
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(shareUrl);
            } else {
                const input = document.createElement('textarea');
                input.value = shareUrl;
                input.setAttribute('readonly', '');
                input.style.position = 'fixed';
                input.style.opacity = '0';
                document.body.appendChild(input);
                input.select();
                const copied = document.execCommand('copy');
                input.remove();
                if (!copied) throw new Error('Falha ao copiar link');
            }
            status.textContent = I18n.t('share.copied');
        } catch (error) {
            status.textContent = I18n.t('share.copy_error');
        }
    });

    nativeButton.addEventListener('click', async () => {
        try {
            await navigator.share({
                title: nativeButton.dataset.shareTitle,
                text: document.title,
                url: nativeButton.dataset.shareUrl
            });
            closeMenu();
        } catch (error) {
            if (error.name !== 'AbortError') status.textContent = I18n.t('share.share_error');
        }
    });

    document.addEventListener('click', event => {
        if (!widget.contains(event.target) && !event.target.closest?.('[data-share-section]')) closeMenu();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !menu.hidden) {
            const trigger = activeTrigger || toggle;
            closeMenu();
            trigger?.focus();
        }
    });
    const refreshShareTargets = () => {
        updateShareTargets(activeTrigger?.dataset.shareSection);
        if (!menu.hidden && activeTrigger) positionMenu(activeTrigger);
    };
    window.addEventListener('scroll', refreshShareTargets, { passive: true });
    window.addEventListener('resize', refreshShareTargets);
    updateShareTargets();
}

function setupLanguageSelector() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => I18n.setLanguage(btn.dataset.lang));
    });
}

const CURRICULO_DATA = {
    personal: {
        name: 'Leandro Stanger',
        email: 'leandrostanger@aol.com',
        phone: '(48) 99644-6508',
        address: 'Nossa Senhora de Caravaggio - Nova Veneza/SC',
        availability: 'Imediata — Presencial (região) ou Remoto',
        linkedin: 'linkedin.com/in/leandrostanger1',
        github: 'github.com/LeandroStanger',
        portfolio: 'https://leandrostanger.github.io/LeandroStanger/'
    },
    summary: 'Profissional em transição para Tecnologia da Informação com formação em Engenharia de Computação e comprovada experiência em suporte técnico, manutenção de computadores e redes. Atuação autônoma desde 2014 em diagnóstico e solução de problemas de hardware e software. Conhecimentos em desenvolvimento web, SQL e administração de sistemas. Disponível imediatamente para atuar presencialmente na região ou remoto.',
    experience: [
        {
            title: 'Operador de Expedição (Tecido Plano | Uniformes)',
            company: 'Confecções Vanelise Ltda.',
            period: '30 de setembro de 2026 – Atual',
            highlights: [
                'Promoção para Operador de Expedição, assumindo maiores responsabilidades pela organização do setor',
                'Acompanhamento e supervisão do carregamento de pedidos',
                'Gestão avançada do estoque da caixaria'
            ]
        },
        {
            title: 'Auxiliar de Expedição Nível 2 (Tecido Plano | Uniformes)',
            company: 'Confecções Vanelise Ltda.',
            period: 'Agosto de 2025 – Setembro de 2026',
            highlights: [
                'Treinamento de novos funcionários',
                'Gestão avançada de estoque da caixaria',
                'Controle de qualidade dos processos de expedição'
            ]
        },
        {
            title: 'Auxiliar de Expedição (Tecido Plano)',
            company: 'Confecções Vanelise Ltda.',
            period: 'Janeiro de 2020 – Agosto de 2025',
            highlights: [
                'Recebimento, triagem e organização de paletes e materiais de tecido plano',
                'Controle de estoque e abastecimento de insumos para a linha de produção',
                'Organização e gestão de peças para revisão e reparo',
                'Apoio na expedição e logística interna de materiais'
            ]
        },
        {
            title: 'Manutenção de Computadores',
            company: 'Autônomo',
            period: 'Janeiro de 2014 – Atual',
            highlights: [
                'Formatação, substituição de componentes e atualização de software',
                'Suporte técnico remoto e presencial, com atendimento direto ao cliente',
                'Diagnóstico e solução de problemas em hardware e software'
            ]
        }
    ],
    education: [
        { title: 'Graduação em Engenharia de Computação', institution: 'Unopar', period: 'Em andamento (início: fev/2025)' },
        { title: 'Técnico em Manutenção e Suporte em Informática', institution: 'AMPLI', period: 'Fev/2024 a Jun/2025' },
        { title: 'Curso de Montagem e Manutenção de Computadores e Redes', institution: 'YesBras Escolas do Brasil', period: 'Abr/2016 a Out/2016' },
        { title: 'Ensino Médio Completo', institution: 'SESI', period: '2015 a Out/2017' },
        { title: 'Curso APP – Administrativo Pessoal e Profissional', institution: 'Escola de Informática Unisoft', period: 'Set/2014 a Set/2015' },
        { title: 'Curso QIT – Qualificação em Informática e Tecnologia', institution: 'Escola de Informática Unisoft', period: 'Set/2013 a Set/2014' }
    ],
    certifications: [
        {
            title: 'Promotor de Gestão, Inovação e Tecnologia para Engenharia',
            issuer: 'Unopar',
            period: '03/02/2025 a 23/05/2025',
            hours: 'Carga horária: 240 horas',
            link: 'https://sada.cogna.com.br/documento/7D26A749-D489-46C0-A4A3-379AB3028D6A'
        }
    ],
    skills: {
        technical: [
            'Manutenção de hardware e software de computadores',
            'Linux (nível intermediário)',
            'Ubuntu Server, CentOS',
            'Docker, Podman, WinBoat, VirtualBox, Shell Script',
            'JavaScript, HTML, CSS',
            'PHP',
            'Node.js, C, Java',
            'SQL e modelagem de banco de dados',
            'Azure Data Studio, SQL Server, Databricks, MySQL, MariaDB, SQLite',
            'Pacote Microsoft Office (Excel, Word, PowerPoint)',
            'Git e controle de versão',
            'Web Scraping'
        ],
        soft: [
            'Pontualidade',
            'Responsabilidade',
            'Atendimento ao cliente',
            'Trabalho em equipe',
            'Organização',
            'Resolução de problemas'
        ]
    }
};

function escapeHtml(value = '') {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function splitSkillValue(value) {
    const parts = [];
    let current = '';
    let parenthesisDepth = 0;

    for (const char of String(value)) {
        if (char === '(') {
            parenthesisDepth += 1;
            current += char;
            continue;
        }

        if (char === ')') {
            parenthesisDepth = Math.max(0, parenthesisDepth - 1);
            current += char;
            continue;
        }

        if (char === ',' && parenthesisDepth === 0) {
            const trimmed = current.trim();
            if (trimmed) parts.push(trimmed);
            current = '';
            continue;
        }

        current += char;
    }

    const lastTrimmed = current.trim();
    if (lastTrimmed) parts.push(lastTrimmed);

    return parts;
}

function splitSkillCards(skillList = []) {
    return skillList
        .flatMap(skill => splitSkillValue(skill))
        .filter((item, index, arr) => arr.indexOf(item) === index);
}

function buildCurriculoPreviewMarkup(data = CURRICULO_DATA) {
    const { personal, summary, education, experience, certifications = [], skills } = data;

    const contactsMarkup = [
        `E-mail: ${escapeHtml(personal.email)}`,
        `WhatsApp: ${escapeHtml(personal.phone)}`,
        `Endereço: ${escapeHtml(personal.address)}`,
        `Disponibilidade: ${escapeHtml(personal.availability)}`,
        `LinkedIn: <a class="cv-contact-link" data-pdf-link href="${escapeHtml(`https://${personal.linkedin}`)}" target="_blank" rel="noopener noreferrer">${escapeHtml(personal.linkedin)}</a>`,
        `GitHub: <a class="cv-contact-link" data-pdf-link href="${escapeHtml(`https://${personal.github}`)}" target="_blank" rel="noopener noreferrer">${escapeHtml(personal.github)}</a>`
    ];

    const educationMarkup = education.map(item => `
        <li>
            <div class="cv-meta">${escapeHtml(item.period)}</div>
            <h4>${escapeHtml(item.title)}</h4>
            <p>${escapeHtml(item.institution)}</p>
        </li>
    `).join('');

    const certificationsMarkup = certifications.map(item => `
        <li>
            <div class="cv-meta">Período: ${escapeHtml(item.period)}</div>
            <h4>${escapeHtml(item.title)}</h4>
            <p>Emitida pela ${escapeHtml(item.issuer)}</p>
            <p><strong>Carga horária:</strong> 240 horas</p>
            ${item.link ? `<a class="cv-contact-link" data-pdf-link href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">Ver certificado</a>` : ''}
        </li>
    `).join('');

    const experienceMarkup = experience.map(item => `
        <li>
            <div class="cv-meta">${escapeHtml(item.period)}</div>
            <h4>${escapeHtml(item.title)}</h4>
            <p>${escapeHtml(item.company)}</p>
            <ul class="cv-highlights">
                ${item.highlights.map(highlight => `<li>${escapeHtml(highlight)}</li>`).join('')}
            </ul>
        </li>
    `).join('');

    const technicalCards = splitSkillCards(skills.technical);
    const softCards = splitSkillCards(skills.soft);

    const technicalMarkup = technicalCards.map(skill => `<article class="cv-skill-card">${escapeHtml(skill)}</article>`).join('');
    const softMarkup = softCards.map(skill => `<article class="cv-skill-card cv-skill-card-alt">${escapeHtml(skill)}</article>`).join('');

    return `<!DOCTYPE html>
    <html lang="pt-BR">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>${escapeHtml(personal.name)} - Currículo</title>
            <style>
                :root {
                    --bg: #f8fafc;
                    --panel: #ffffff;
                    --primary: #0f172a;
                    --primary-soft: #1e293b;
                    --accent: #10b981;
                    --muted: #475569;
                    --line: #e2e8f0;
                    --tag: #ecfeff;
                    --tag-alt: #f1f5f9;
                }
                * { box-sizing: border-box; }
                @page {
                    size: A4 portrait;
                    margin: 0;
                }
                html, body {
                    width: 100%;
                    margin: 0;
                    padding: 0;
                }
                body {
                    display: flex;
                    justify-content: center;
                    font-family: Arial, Helvetica, sans-serif;
                    background: var(--bg);
                    color: var(--primary);
                }
                .cv-page {
                    background: var(--panel);
                    width: 100%;
                    min-height: 210mm;
                    max-width: 100%;
                    margin: 0;
                    overflow: hidden;
                }
                .cv-header {
                    display: grid;
                    grid-template-columns: minmax(0, 1fr) 112px;
                    align-items: center;
                    gap: 24px;
                    padding: 32px 36px 20px;
                    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
                    border-radius: 16px;
                    color: #fff;
                }
                .cv-header-content {
                    min-width: 0;
                }
                .cv-header h1 {
                    margin: 0 0 8px;
                    font-size: 2.1rem;
                }
                .cv-photo {
                    display: block;
                    width: 112px;
                    height: 136px;
                    border: 2px solid rgba(255,255,255,0.7);
                    border-radius: 10px;
                    object-fit: cover;
                    object-position: center;
                }
                .cv-contact-list {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 6px 16px;
                    margin-top: 12px;
                    font-size: 0.82rem;
                    color: rgba(255,255,255,0.82);
                    line-height: 1.5;
                }
                .cv-contact-link {
                    display: inline-block;
                    color: inherit;
                    line-height: 1;
                    padding-bottom: 1px;
                    border-bottom: 1px solid rgba(255,255,255,0.5);
                    text-decoration: none;
                }
                .cv-body {
                    display: grid;
                    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
                    align-items: start;
                    gap: 0 28px;
                    padding: 28px 36px 36px;
                }
                .cv-section {
                    margin-bottom: 20px;
                }
                .cv-section:first-child {
                    grid-column: 1 / -1;
                }
                .cv-section:nth-child(2) {
                    grid-column: 1;
                    grid-row: 2;
                }
                .cv-section:nth-child(3) {
                    grid-column: 2;
                }
                .cv-section:nth-child(3) {
                    grid-row: 2;
                }
                .cv-section:nth-child(4) {
                    grid-column: 1 / -1;
                    grid-row: 3;
                }
                .cv-section:nth-child(5) {
                    grid-column: 1 / -1;
                    grid-row: 4;
                }
                .cv-section-title {
                    margin: 0 0 14px;
                    font-size: 1.18rem;
                    color: var(--primary);
                    letter-spacing: 0.02em;
                    border-bottom: 2px solid rgba(16, 185, 129, 0.5);
                    padding-bottom: 8px;
                }
                .cv-summary {
                    margin: 0;
                    font-size: 0.98rem;
                    line-height: 1.7;
                    color: var(--primary-soft);
                }
                ul.cv-list, .cv-highlights {
                    margin: 0;
                    padding-left: 18px;
                }
                .cv-list li, .cv-highlights li {
                    margin-bottom: 10px;
                    color: var(--primary-soft);
                    line-height: 1.6;
                }
                .cv-meta {
                    color: var(--accent);
                    font-size: 0.78rem;
                    font-weight: 700;
                    letter-spacing: 0.02em;
                    text-transform: uppercase;
                    margin-bottom: 8px;
                }
                .cv-list h4, .cv-highlights h4 {
                    margin: 0 0 4px;
                    font-size: 1rem;
                }
                .cv-list p {
                    margin: 0 0 8px;
                    color: var(--muted);
                }
                .cv-skill-group {
                    margin-top: 18px;
                }
                .cv-skill-title {
                    margin: 0 0 12px;
                    font-size: 1rem;
                    color: var(--primary);
                }
                .cv-skill-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
                    gap: 10px;
                }
                .cv-skill-card {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-height: 38px;
                    padding: 8px 10px;
                    border-radius: 12px;
                    background: linear-gradient(135deg, rgba(16, 185, 129, 0.18) 0%, rgba(59, 130, 246, 0.14) 100%);
                    border: 1px solid rgba(16, 185, 129, 0.35);
                    color: #0f172a;
                    font-size: 0.72rem;
                    font-weight: 700;
                    text-align: center;
                    line-height: 1.35;
                    white-space: normal;
                    overflow-wrap: anywhere;
                    word-break: break-word;
                    box-shadow: 0 10px 20px rgba(16, 185, 129, 0.08);
                    transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
                }
                .cv-skill-card:hover {
                    transform: translateY(-2px);
                    border-color: rgba(16, 185, 129, 0.8);
                    box-shadow: 0 14px 24px rgba(16, 185, 129, 0.16);
                }
                .cv-skill-card-alt {
                    background: linear-gradient(135deg, rgba(59, 130, 246, 0.12) 0%, rgba(14, 165, 233, 0.08) 100%);
                    border-color: rgba(59, 130, 246, 0.3);
                }
                @media (max-width: 640px) {
                    body { padding: 14px; }
                    .cv-header, .cv-body { padding-left: 18px; padding-right: 18px; }
                    .cv-header { grid-template-columns: minmax(0, 1fr) 84px; gap: 14px; }
                    .cv-photo { width: 84px; height: 104px; }
                    .cv-contact-list { grid-template-columns: 1fr; }
                    .cv-body { grid-template-columns: 1fr; }
                    .cv-section:first-child,
                    .cv-section:nth-child(2),
                    .cv-section:nth-child(3),
                    .cv-section:nth-child(4),
                    .cv-section:nth-child(5) {
                        grid-column: 1;
                        grid-row: auto;
                    }
                }
                body.pdf-export {
                    width: 1100px;
                    padding: 0;
                }
                body.pdf-export .cv-page {
                    width: 1100px;
                    max-width: none;
                }
                body.pdf-export .cv-header,
                body.pdf-export .cv-body {
                    padding-left: 36px;
                    padding-right: 36px;
                }
                body.pdf-export .cv-contact-list {
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                }
                body.pdf-export .cv-body {
                    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
                }
                body.pdf-export .cv-section:first-child {
                    grid-column: 1 / -1;
                }
                body.pdf-export .cv-section:nth-child(2) {
                    grid-column: 1;
                    grid-row: 2;
                }
                body.pdf-export .cv-section:nth-child(3) {
                    grid-column: 2;
                    grid-row: 2;
                }
                body.pdf-export .cv-section:nth-child(4) {
                    grid-column: 1 / -1;
                    grid-row: 3;
                }
                body.pdf-export .cv-section:nth-child(5) {
                    grid-column: 1 / -1;
                    grid-row: 4;
                }
            </style>
        </head>
        <body>
            <article class="cv-page">
                <header class="cv-header">
                    <div class="cv-header-content">
                        <h1>${escapeHtml(personal.name)}</h1>
                        <div class="cv-contact-list">
                            ${contactsMarkup.map(item => `<div>${item}</div>`).join('')}
                        </div>
                    </div>
                    <img class="cv-photo" src="${escapeHtml(new URL('img/perfil.webp', document.baseURI).href)}"
                        alt="Foto de perfil de ${escapeHtml(personal.name)}">
                </header>
                <main class="cv-body">
                    <section class="cv-section">
                        <h2 class="cv-section-title">Resumo profissional</h2>
                        <p class="cv-summary">${escapeHtml(summary)}</p>
                    </section>

                    <section class="cv-section">
                        <h2 class="cv-section-title">Experiência profissional</h2>
                        <ul class="cv-list">${experienceMarkup}</ul>
                    </section>

                    <section class="cv-section">
                        <h2 class="cv-section-title">Formação acadêmica</h2>
                        <ul class="cv-list">${educationMarkup}</ul>
                    </section>

                    <section class="cv-section">
                        <h2 class="cv-section-title">Certificações</h2>
                        <ul class="cv-list">${certificationsMarkup}</ul>
                    </section>

                    <section class="cv-section">
                        <h2 class="cv-section-title">Competências</h2>
                        <div class="cv-skill-group">
                            <h3 class="cv-skill-title">Técnicas</h3>
                            <div class="cv-skill-grid">${technicalMarkup}</div>
                        </div>
                        <div class="cv-skill-group">
                            <h3 class="cv-skill-title">Comportamentais</h3>
                            <div class="cv-skill-grid">${softMarkup}</div>
                        </div>
                    </section>
                </main>
            </article>
        </body>
    </html>`;
}

function openCurriculoPreview() {
    const modal = document.getElementById('curriculo-preview-modal');
    const iframe = document.getElementById('curriculo-preview-frame');
    if (!modal || !iframe) return;

    iframe.srcdoc = buildCurriculoPreviewMarkup(CURRICULO_DATA);
    modal.hidden = false;
    modal.classList.add('is-open');
    document.body.classList.add('modal-open');
}

function closeCurriculoPreview() {
    const modal = document.getElementById('curriculo-preview-modal');
    if (!modal) return;

    modal.classList.remove('is-open');
    modal.hidden = true;
    document.body.classList.remove('modal-open');
}

async function generateCurriculoPdf() {
    const iframe = document.getElementById('curriculo-preview-frame');
    const previewDocument = iframe?.contentDocument;
    const previewWindow = iframe?.contentWindow;
    const resumePage = previewDocument?.querySelector('.cv-page');
    if (!previewDocument || !previewWindow || !resumePage) {
        throw new Error('A pré-visualização do currículo ainda não está pronta.');
    }

    await previewDocument.fonts.ready;
    await Promise.all(Array.from(resumePage.querySelectorAll('img'), image => new Promise((resolve, reject) => {
        if (image.complete) {
            if (image.naturalWidth > 0) {
                resolve();
            } else {
                reject(new Error('Não foi possível carregar a foto do currículo.'));
            }
            return;
        }

        image.addEventListener('load', resolve, { once: true });
        image.addEventListener('error', () => {
            reject(new Error('Não foi possível carregar a foto do currículo.'));
        }, { once: true });
    })));

    if (typeof previewWindow.html2pdf !== 'function') {
        const bundleScript = Array.from(document.scripts)
            .find(script => script.src.includes('html2pdf.js'));
        if (!bundleScript) {
            throw new Error('A biblioteca de geração do PDF não foi encontrada.');
        }

        await new Promise((resolve, reject) => {
            const script = previewDocument.createElement('script');
            script.src = bundleScript.src;
            script.addEventListener('load', resolve, { once: true });
            script.addEventListener('error', () => {
                reject(new Error('Não foi possível carregar a biblioteca de geração do PDF.'));
            }, { once: true });
            previewDocument.head.appendChild(script);
        });
    }

    if (typeof previewWindow.html2pdf !== 'function') {
        throw new Error('A biblioteca de geração do PDF não foi carregada na pré-visualização.');
    }

    const previousScrollX = previewWindow.scrollX;
    const previousScrollY = previewWindow.scrollY;
    const previousIframeWidth = iframe.style.width;
    const alreadyExporting = previewDocument.body.classList.contains('pdf-export');

    try {
        iframe.style.width = '794px';
        previewDocument.body.classList.add('pdf-export');
        previewWindow.scrollTo(0, 0);

        await new Promise(resolve => {
            previewWindow.requestAnimationFrame(() => {
                previewWindow.requestAnimationFrame(resolve);
            });
        });

        const pageBounds = resumePage.getBoundingClientRect();
        if (!pageBounds.width || !pageBounds.height) {
            throw new Error('A pré-visualização do currículo não possui dimensões válidas.');
        }

        const pdfLinks = Array.from(resumePage.querySelectorAll('[data-pdf-link]'))
            .map(link => ({
                url: link.href,
                bounds: link.getBoundingClientRect()
            }));

        const canvas = await previewWindow.html2pdf()
            .set({
                margin: 0,
                html2canvas: {
                    scale: 2,
                    useCORS: true,
                    backgroundColor: '#ffffff',
                    logging: false,
                    windowWidth: Math.ceil(pageBounds.width),
                    windowHeight: Math.ceil(pageBounds.height),
                    scrollX: 0,
                    scrollY: 0
                },
                jsPDF: {
                    unit: 'mm',
                    format: [
                        pageBounds.width * 25.4 / 96,
                        pageBounds.height * 25.4 / 96
                    ],
                    orientation: 'portrait',
                    compress: true
                }
            })
            .from(resumePage)
            .toCanvas()
            .get('canvas');

        if (!canvas.width || !canvas.height) {
            throw new Error('Não foi possível capturar a pré-visualização do currículo.');
        }

        const JsPDF = window.jspdf?.jsPDF;
        if (typeof JsPDF !== 'function') {
            throw new Error('A biblioteca jsPDF não foi carregada.');
        }

        const pageWidth = 210;
        const margin = 4;
        const contentWidth = pageWidth - margin * 2;
        const scale = contentWidth / canvas.width;
        const imageHeight = canvas.height * scale;
        const pageHeight = imageHeight + margin * 2;
        const pdf = new JsPDF({
            unit: 'mm',
            format: [pageWidth, pageHeight],
            orientation: 'portrait',
            compress: true
        });

        pdf.addImage(
            canvas.toDataURL('image/jpeg', 0.98),
            'JPEG',
            margin,
            margin,
            contentWidth,
            imageHeight,
            'CURRICULO',
            'FAST'
        );
        pdfLinks.forEach(({ url, bounds }) => {
            pdf.link(
                margin + (bounds.left - pageBounds.left) * canvas.width / pageBounds.width * scale,
                margin + (bounds.top - pageBounds.top) * canvas.height / pageBounds.height * scale,
                bounds.width * canvas.width / pageBounds.width * scale,
                bounds.height * canvas.height / pageBounds.height * scale,
                { url, border: [0, 0, 0] }
            );
        });
        pdf.save('Curriculo_Leandro_Stanger.pdf');
    } finally {
        previewWindow.scrollTo(previousScrollX, previousScrollY);
        iframe.style.width = previousIframeWidth;
        if (!alreadyExporting) previewDocument.body.classList.remove('pdf-export');
    }
}

async function initDownloadCurriculo() {
    const downloadBtn = document.getElementById('download-curriculo');
    const modal = document.getElementById('curriculo-preview-modal');
    const closeBtn = document.getElementById('close-curriculo-preview');
    const downloadPdfBtn = document.getElementById('download-curriculo-pdf');

    if (!downloadBtn || !modal || !closeBtn || !downloadPdfBtn) return;

    downloadBtn.addEventListener('click', (event) => {
        event.preventDefault();
        openCurriculoPreview();
    });

    closeBtn.addEventListener('click', closeCurriculoPreview);

    downloadPdfBtn.addEventListener('click', async () => {
        downloadPdfBtn.disabled = true;
        try {
            await generateCurriculoPdf();
        } catch (error) {
            console.error('Erro ao gerar o PDF do currículo:', error);
            alert('Não foi possível gerar o PDF. Verifique sua conexão e tente novamente.');
        } finally {
            downloadPdfBtn.disabled = false;
        }
    });
}

function shuffleTechnologiesIcons() {
    const containers = document.querySelectorAll('.tecnologia-icons');
    containers.forEach(container => {
        const icons = Array.from(container.children);
        shuffleArray(icons);
        icons.forEach(icon => container.appendChild(icon));
    });
}

function initContactForm() {
    const form = document.querySelector('.contato-info .form');
    const status = document.getElementById('form-status');
    const emailInput = form?.querySelector('input[type="email"]');
    const submitButton = form?.querySelector('button[type="submit"]');
    if (!form || !status || !emailInput || !submitButton) return;

    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (!emailInput.checkValidity()) {
            emailInput.reportValidity();
            return;
        }

        status.className = 'form-status';
        status.textContent = I18n.t('sections.contato.form.sending');
        submitButton.disabled = true;

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new URLSearchParams(new FormData(form)),
                mode: 'no-cors'
            });
            if (!response.ok && response.type !== 'opaque' && response.type !== 'opaqueredirect') {
                throw new Error(`HTTP ${response.status}`);
            }

            status.classList.add('success');
            const successIcon = document.createElement('i');
            successIcon.className = 'fas fa-check-circle';
            successIcon.setAttribute('aria-hidden', 'true');
            status.replaceChildren(successIcon, document.createTextNode(` ${I18n.t('sections.contato.form.success')}`));
            form.reset();
        } catch (error) {
            console.error('Erro ao enviar formulário de contato:', error);
            status.classList.add('error');
            status.textContent = I18n.t('sections.contato.form.error');
        } finally {
            submitButton.disabled = false;
        }
    });
}

// ==================== FUNÇÃO PARA INICIALIZAR A SEÇÃO DE DOAÇÕES ====================
function initDoacoes() {
    const donationTabs = document.querySelector('.doacoes-tabs');
    if (donationTabs && !donationTabs._tabsInitialized) {
        const tabs = Array.from(donationTabs.querySelectorAll('[role="tab"]'));
        const panels = Array.from(donationTabs.querySelectorAll('[role="tabpanel"]'));

        const activateTab = (selectedTab) => {
            tabs.forEach(tab => {
                const selected = tab === selectedTab;
                tab.setAttribute('aria-selected', String(selected));
                tab.tabIndex = selected ? 0 : -1;
            });

            panels.forEach(panel => {
                panel.hidden = panel.getAttribute('aria-labelledby') !== selectedTab.id;
            });
        };

        donationTabs.addEventListener('click', event => {
            const tab = event.target.closest('[role="tab"]');
            if (tab) activateTab(tab);
        });

        donationTabs.addEventListener('keydown', event => {
            const currentTab = event.target.closest('[role="tab"]');
            if (!currentTab) return;

            const currentIndex = tabs.indexOf(currentTab);
            let nextIndex;
            if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
            else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
            else if (event.key === 'Home') nextIndex = 0;
            else if (event.key === 'End') nextIndex = tabs.length - 1;
            else return;

            event.preventDefault();
            tabs[nextIndex].focus();
            activateTab(tabs[nextIndex]);
        });

        donationTabs._tabsInitialized = true;
    }

    const qrcodeDiv = document.getElementById('qrcode');
    if (qrcodeDiv) {
        qrcodeDiv.innerHTML = '';
        if (typeof QRCode !== 'undefined') {
            const pixPayload = "00020126580014BR.GOV.BCB.PIX0136c348f1e6-72fa-4988-a2e9-3ac7d539de845204000053039865802BR5915Leandro Stanger6009SAO PAULO62140510tNIDka78Nd6304D2D3";
            new QRCode(qrcodeDiv, {
                text: pixPayload,
                width: 100,
                height: 100,
                colorDark: document.documentElement.classList.contains('light-theme') ? '#000000' : '#ffffff',
                colorLight: document.documentElement.classList.contains('light-theme') ? '#ffffff' : '#000000',
                correctLevel: QRCode.CorrectLevel.H
            });
        } else {
            qrcodeDiv.innerHTML = `<p style="color: var(--color-error);">${I18n.t('sections.doacoes.qrcode_unavailable')}</p>`;
        }
    }

    const copiarBtn = document.getElementById('copiar-chave');
    if (copiarBtn) {
        const newBtn = copiarBtn.cloneNode(true);
        copiarBtn.parentNode.replaceChild(newBtn, copiarBtn);

        newBtn.addEventListener('click', async () => {
            const pixKeyElement = document.getElementById('pix-chave');
            if (!pixKeyElement) return;
            const pixKey = pixKeyElement.textContent;

            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(pixKey);
                } else {
                    const textArea = document.createElement('textarea');
                    textArea.value = pixKey;
                    document.body.appendChild(textArea);
                    textArea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textArea);
                }

                const originalText = newBtn.innerHTML;
                const feedbackText = I18n.t('sections.doacoes.pix.copiado') || 'Chave copiada!';
                newBtn.innerHTML = `<i class="fas fa-check"></i> ${feedbackText}`;
                setTimeout(() => {
                    newBtn.innerHTML = originalText;
                }, 2000);
            } catch (err) {
                console.error('Erro ao copiar:', err);
                alert(I18n.t('sections.doacoes.copy_failed_key'));
            }
        });
    }

    const transferenciaContainer = document.querySelector('.doacoes-transferencia');
    if (transferenciaContainer && !transferenciaContainer._hasCopyListener) {
        transferenciaContainer.addEventListener('click', async (e) => {
            const copyButton = e.target.closest('.copy-button');
            if (!copyButton) return;
            e.preventDefault();

            const textToCopy = copyButton.dataset.copy;
            if (!textToCopy) return;

            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(textToCopy);
                } else {
                    const textArea = document.createElement('textarea');
                    textArea.value = textToCopy;
                    document.body.appendChild(textArea);
                    textArea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textArea);
                }

                const textSpan = copyButton.querySelector('span[data-i18n]') || copyButton.querySelector('span');
                if (textSpan) {
                    const originalText = textSpan.textContent;
                    textSpan.textContent = 'Copiado!';
                    copyButton.classList.add('copied');
                    setTimeout(() => {
                        textSpan.textContent = originalText;
                        copyButton.classList.remove('copied');
                    }, 1500);
                } else {
                    const originalText = copyButton.textContent;
                    copyButton.textContent = 'Copiado!';
                    copyButton.classList.add('copied');
                    setTimeout(() => {
                        copyButton.textContent = originalText;
                        copyButton.classList.remove('copied');
                    }, 1500);
                }
            } catch (err) {
                console.error('Erro ao copiar:', err);
                alert(I18n.t('sections.doacoes.copy_failed_number'));
            }
        });
        transferenciaContainer._hasCopyListener = true;
    }

    const cryptoContainer = document.querySelector('.doacoes-crypto');
    if (cryptoContainer && !window.cryptoRandomized) {
        const fixedCryptos = ['bitcoin', 'ethereum', 'solana'];
        const items = Array.from(cryptoContainer.children);

        const fixedItems = [];
        const otherItems = [];

        items.forEach(item => {
            const crypto = item.dataset.crypto;
            if (fixedCryptos.includes(crypto)) {
                fixedItems.push(item);
            } else {
                otherItems.push(item);
            }
        });

        for (let i = otherItems.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [otherItems[i], otherItems[j]] = [otherItems[j], otherItems[i]];
        }

        cryptoContainer.innerHTML = '';
        fixedItems.forEach(item => cryptoContainer.appendChild(item));
        otherItems.forEach(item => cryptoContainer.appendChild(item));

        window.cryptoRandomized = true;
    }

    if (cryptoContainer && !cryptoContainer._paginationInitialized) {
        const cryptoItems = Array.from(cryptoContainer.querySelectorAll(':scope > .crypto-item'));
        const pageSize = 10;
        let visibleCount = Math.min(pageSize, cryptoItems.length);

        cryptoItems.forEach((item, index) => {
            item.hidden = index >= visibleCount;
        });

        if (cryptoItems.length > pageSize) {
            const controls = document.createElement('div');
            controls.className = 'crypto-load-more-wrap';

            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'btn btn-secondary crypto-load-more';
            button.innerHTML = `<i class="fas fa-plus"></i> ${I18n.t('sections.doacoes.crypto.load_more')}`;
            controls.appendChild(button);
            cryptoContainer.insertAdjacentElement('afterend', controls);

            button.addEventListener('click', () => {
                const nextVisibleCount = Math.min(visibleCount + pageSize, cryptoItems.length);
                cryptoItems.slice(visibleCount, nextVisibleCount).forEach(item => {
                    item.hidden = false;
                });
                visibleCount = nextVisibleCount;

                if (visibleCount >= cryptoItems.length) controls.remove();
            });
        }

        cryptoContainer._paginationInitialized = true;
    }

    const cryptoContainerQR = document.querySelector('.doacoes-crypto');
    if (cryptoContainerQR) {
        if (!cryptoContainerQR._hasCopyListener) {
            cryptoContainerQR.addEventListener('click', async (e) => {
                const copyButton = e.target.closest('.btn-copy-crypto');
                if (!copyButton) return;
                e.preventDefault();

                const address = copyButton.dataset.address;
                if (!address) return;

                try {
                    if (navigator.clipboard && window.isSecureContext) {
                        await navigator.clipboard.writeText(address);
                    } else {
                        const textArea = document.createElement('textarea');
                        textArea.value = address;
                        document.body.appendChild(textArea);
                        textArea.select();
                        document.execCommand('copy');
                        document.body.removeChild(textArea);
                    }

                    const originalHTML = copyButton.innerHTML;
                    const successText = I18n.t('sections.doacoes.crypto.copySuccess') || 'Endereço copiado com sucesso!';
                    copyButton.innerHTML = `<i class="fas fa-check"></i> ${successText}`;
                    setTimeout(() => {
                        copyButton.innerHTML = originalHTML;
                    }, 2000);
                } catch (err) {
                    console.error('Erro ao copiar endereço:', err);
                    alert(I18n.t('sections.doacoes.copy_failed_address'));
                }
            });
            cryptoContainerQR._hasCopyListener = true;
        }
    }

    const internacionalContainer = document.querySelector('.doacoes-internacional');
    if (internacionalContainer && !internacionalContainer._hasCopyListener) {
        internacionalContainer.addEventListener('click', async (e) => {
            const copyButton = e.target.closest('.btn-copy-internacional');
            if (!copyButton) return;
            e.preventDefault();

            const number = copyButton.dataset.number;
            if (!number) return;

            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(number);
                } else {
                    const textArea = document.createElement('textarea');
                    textArea.value = number;
                    document.body.appendChild(textArea);
                    textArea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textArea);
                }

                const originalHTML = copyButton.innerHTML;
                const successText = I18n.t('sections.doacoes.internacional.copyNumberSuccess') || 'Número copiado!';
                copyButton.innerHTML = `<i class="fas fa-check"></i> ${successText}`;
                setTimeout(() => {
                    copyButton.innerHTML = originalHTML;
                }, 2000);
            } catch (err) {
                console.error('Erro ao copiar número:', err);
                alert(I18n.t('sections.doacoes.copy_failed_number'));
            }
        });
        internacionalContainer._hasCopyListener = true;
    }

    setDefaultDonationTab();
}

function setDefaultDonationTab() {
    const isBrazilianReal = AppState.currentLang === 'pt';
    const selectedTabId = isBrazilianReal ? 'doacao-tab-real' : 'doacao-tab-internacional';
    const selectedTab = document.getElementById(selectedTabId);
    const donationTabs = selectedTab?.closest('.doacoes-tabs');
    if (!donationTabs) return;

    donationTabs.querySelectorAll('[role="tab"]').forEach(tab => {
        const selected = tab === selectedTab;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
    });

    donationTabs.querySelectorAll('[role="tabpanel"]').forEach(panel => {
        panel.hidden = panel.getAttribute('aria-labelledby') !== selectedTabId;
    });
}

// ==================== INTEGRAÇÃO COM HTMX ====================
document.addEventListener('htmx:afterSwap', function(evt) {
    if (evt.target.id === 'projetos-grid') {
        const count = evt.target.children.length;
        const counter = document.getElementById('contador-projetos');
        if (counter) {
            const foundText = I18n.t('sections.projetos.found');
            counter.textContent = `${count} ${foundText}`;
        }
        if (window.projectsSearch) {
            window.projectsSearch.projects = Array.from(evt.target.children);
            window.projectsSearch.filter();
        }
    }
});

// ==================== INICIALIZAÇÃO PRINCIPAL ====================
(async function init() {
    try {
        document.documentElement.classList.remove('no-js');
        document.documentElement.classList.add('js');

        const browserLang = (navigator.language || 'en').split('-')[0].toLowerCase();
        AppState.currentLang = AppState.supportedLangs.includes(browserLang) ? browserLang : 'en';

        AppState.subscribe(() => {
            I18n.translateStaticElements();
            Renderer.renderAll();
            I18n.updateActiveButton();
            toggleAdsVisibility();
            renderFeed();
            renderStatus();
        });

        await I18n.loadTranslations(AppState.currentLang);
        document.documentElement.classList.remove('translation-loading');
        document.getElementById('translation-loader')?.setAttribute('hidden', '');

        updateCurrentYear();
        initTypewriter();
        setupLanguageSelector();
        initSmoothScroll();
        initBackToTop();
        initShareWidget();
        initDownloadCurriculo();
        initContactForm();
        initDoacoes();

        const modal = document.getElementById('modal-marcas');
        const closeBtn = modal?.querySelector('.modal-close');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.style.display = 'none';
                    document.body.classList.remove('modal-open');
                }
            });
            if (closeBtn) {
                closeBtn.addEventListener('click', () => {
                    modal.style.display = 'none';
                    document.body.classList.remove('modal-open');
                });
            }
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && modal.style.display === 'flex') {
                    modal.style.display = 'none';
                    document.body.classList.remove('modal-open');
                }
            });
        }

        const isLight = document.documentElement.classList.contains('light-theme');
        initParticles(isLight);

        ThemeManager.init();

        window.projectsSearch = new ProjectsSearch();

        renderFeed();
        renderStatus();

        I18n.updateActiveButton();

        shuffleTechnologiesIcons();
        Renderer.initTechnologyCarousels();

        toggleAdsVisibility();

        console.log('Inicialização concluída com sucesso.');
    } catch (error) {
        console.error('Erro crítico na inicialização:', error);
        const body = document.body;
        body.innerHTML += '<div style="background: red; color: white; padding: 1rem; text-align: center;">Erro ao carregar o site. Tente recarregar a página.</div>';
    }
})();