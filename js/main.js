/**
 * IVANNA - Libro Digital Interactivo
 * Versión 10/10 - Premium Mobile-First
 */

// =============================================
// CONFIGURACIÓN
// =============================================

const CONFIG = {
    hub: {
        title: "Para Ivanna",
        items: [
            { id: "magazine", title: "Nuestros momentos", desc: "Revista interactiva" },
            { id: "gallery", title: "Galería de imágenes", desc: "Nuestras fotos" },
            { id: "songs", title: "Canciones", desc: "Que me recuerdan a ti" }
        ]
    },
    magazine: {
        pages: [
            { type: "cover-front", src: "assets/images/magazine/cover-front.svg" },
            { src: "assets/images/magazine/p1.svg" },
            { src: "assets/images/magazine/p2.svg" },
            { src: "assets/images/magazine/p3.svg" },
            { src: "assets/images/magazine/p4.svg" },
            { src: "assets/images/magazine/p5.svg" },
            { src: "assets/images/magazine/p6.svg" },
            { src: "assets/images/magazine/p7.svg" },
            { src: "assets/images/magazine/p8.svg" },
            { src: "assets/images/magazine/p9.svg" },
            { src: "assets/images/magazine/p10.svg" },
            { src: "assets/images/magazine/p11.svg" },
            { src: "assets/images/magazine/p12.svg" },
            { src: "assets/images/magazine/p13.svg" },
            { src: "assets/images/magazine/p14.svg" },
            { src: "assets/images/magazine/p15.svg" },
            { src: "assets/images/magazine/p16.svg" },
            { src: "assets/images/magazine/p17.svg" },
            { src: "assets/images/magazine/p18.svg" },
            { src: "assets/images/magazine/p19.svg" },
            { src: "assets/images/magazine/p20.svg" },
            { type: "cover-back", src: "assets/images/magazine/cover-back.svg" }
        ],
        pageCount: 20,
        pageTurnSpeed: 780
    },
    gallery: {
        images: [
            { src: "assets/images/gallery/p1.png", caption: "" },
            { src: "assets/images/gallery/p2.png", caption: "" },
            { src: "assets/images/gallery/p3.png", caption: "" },
            { src: "assets/images/gallery/p4.png", caption: "" },
            { src: "assets/images/gallery/p5.png", caption: "" },
            { src: "assets/images/gallery/p6.png", caption: "" },
            { src: "assets/images/gallery/p7.png", caption: "" },
            { src: "assets/images/gallery/p8.png", caption: "" },
            { src: "assets/images/gallery/p9.png", caption: "" },
            { src: "assets/images/gallery/p10.png", caption: "" },
            { src: "assets/images/gallery/p11.png", caption: "" },
            { src: "assets/images/gallery/p12.png", caption: "" },
            { src: "assets/images/gallery/p13.png", caption: "" },
            { src: "assets/images/gallery/p14.png", caption: "" },
            { src: "assets/images/gallery/p15.png", caption: "" },
            { src: "assets/images/gallery/p16.png", caption: "" },
            { src: "assets/images/gallery/p17.png", caption: "" },
            { src: "assets/images/gallery/p18.png", caption: "" },
            { src: "assets/images/gallery/p19.png", caption: "" },
            { src: "assets/images/gallery/p20.png", caption: "" },
            { src: "assets/images/gallery/p21.png", caption: "" },
            { src: "assets/images/gallery/p22.png", caption: "" },
            { src: "assets/images/gallery/p23.png", caption: "" },
            { src: "assets/images/gallery/p24.png", caption: "" },
            { src: "assets/images/gallery/p25.png", caption: "" },
            { src: "assets/images/gallery/p26.png", caption: "" },
            { src: "assets/images/gallery/p27.png", caption: "" },
            { src: "assets/images/gallery/p28.png", caption: "" },
            { src: "assets/images/gallery/p29.png", caption: "" },
            { src: "assets/images/gallery/p30.png", caption: "" },
            { src: "assets/images/gallery/p31.png", caption: "" },
            { src: "assets/images/gallery/p32.png", caption: "" }
        ]
    },
    songs: {
        items: [
            {
                title: "Airplane Mode",
                artist: "Limbo",
                audioSrc: "assets/audio/Song-AirplaneMode.mp3",
                cover: "assets/images/songs/airplanemode.jpg",
                note: "Me recuerda a ti porque no sé, es muy tú y la vi en tiktok JAJA"
            },
            {
                title: "Not you too",
                artist: "Drake",
                audioSrc: "assets/audio/notyoutoo.mp3",
                cover: "assets/images/songs/notyoutoo.png",
                note: "Sé que te gusta y a mi tmb asi q la puse"
            }
        ]
    },
    finale: {
        mainText: "Ni todas las palabras que pueda llegar a escribir, serán suficientes para expresar lo mucho que te amo.",
        closingText: "Feliz cumpleaños. 💗",
        typewriterSpeed: 35
    }
};

// =============================================
// ESTADO GLOBAL
// =============================================

const state = {
    currentSection: null,
    isLoading: true,
    magazine: {
        isOpen: false,
        isAnimating: false,
        currentPage: 0,
        totalPages: 20,
        totalSheets: 0
    },
    finale: {
        pageTurnInterval: null,
        pageIndex: 0,
        heartInterval: null
    },
    gallery: {
        currentIndex: 0
    },
    audio: {
        isMuted: false,
        isPlaying: false,
        currentSong: null
    },
    secrets: {
        clickCount: 0,
        lastClickTime: 0,
        konami: [],
        foundSecrets: []
    },
    three: {
        scene: null,
        camera: null,
        renderer: null,
        stars: null,
        planets: [],
        animationId: null
    },
    particles: {
        container: null,
        enabled: true
    }
};

// =============================================
// ELEMENTOS DEL DOM
// =============================================

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

let elements = {};

// =============================================
// INICIALIZACIÓN
// =============================================

document.addEventListener('DOMContentLoaded', init);

async function init() {
    // Cache de elementos
    cacheElements();
    
    // Crear contenedor de partículas del cursor
    createCursorParticles();
    
    // Inicializar Three.js para fondo espacial
    initThreeJS();
    
    // Simular carga con progreso
    await simulateLoading();
    
    // Configurar eventos
    setupEventListeners();
    setupCustomCursor();
    setupCursorParticles();
    setupSecrets();
    
    // Cargar contenido dinámico
    loadGallery();
    loadSongs();
    
    // Cargar estado guardado
    loadProgress();

    startBackgroundMusic();
    document.addEventListener('pointerdown', startBackgroundMusic, { once: true });
}

function cacheElements() {
    elements = {
        loader: $('#loader'),
        progressBar: $('#progressBar'),
        cursor: $('#cursor'),
        fullscreenBtn: $('#fullscreenBtn'),
        audioBtn: $('#audioBtn'),
        audioControl: $('#audioControl'),
        hub: $('#hub'),
        magazineSection: $('#magazine-section'),
        gallerySection: $('#gallery-section'),
        songsSection: $('#songs-section'),
        finaleSection: $('#finale-section'),
        magazine: $('#magazine'),
        magazineHint: $('#magazineHint'),
        magazineControls: $('#magazineControls'),
        magazineProgress: $('#magazineProgress'),
        magazineProgressBar: $('#magazineProgressBar'),
        pageTurnSound: $('#pageTurnSound'),
        backgroundMusic: $('#backgroundMusic'),
        songMusic: $('#songMusic'),
        galleryGrid: $('#galleryGrid'),
        galleryModal: $('#galleryModal'),
        songsList: $('#songsList'),
        spaceCanvas: $('#spaceCanvas')
    };
}

function simulateLoading() {
    return new Promise(resolve => {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 20;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                
                setTimeout(() => {
                    elements.loader.classList.add('fade-out');
                    setTimeout(() => {
                        elements.loader.classList.add('hidden');
                        state.isLoading = false;
                        showSection('hub');
                        resolve();
                    }, 1000);
                }, 300);
            }
            elements.progressBar.style.width = `${progress}%`;
        }, 150);
    });
}

// =============================================
// THREE.JS - FONDO ESPACIAL 3D
// =============================================

function initThreeJS() {
    const canvas = elements.spaceCanvas;
    if (!canvas || typeof THREE === 'undefined') {
        console.log('Three.js no disponible');
        return;
    }

    try {
        const { scene, camera, renderer } = createScene(canvas);
        state.three.scene = scene;
        state.three.camera = camera;
        state.three.renderer = renderer;

        createStars(scene);
        createPlanets(scene);

        animateThree();
    } catch (e) {
        console.log('Error Three.js:', e);
    }
}

function createScene(canvas) {
    const scene = new THREE.Scene();
    
    const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 50;

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    return { scene, camera, renderer };
}

function createStars(scene) {
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 1500;
    const positions = new Float32Array(starsCount * 3);
    const colors = new Float32Array(starsCount * 3);

    for (let i = 0; i < starsCount; i++) {
        const i3 = i * 3;
        positions[i3] = (Math.random() - 0.5) * 200;
        positions[i3 + 1] = (Math.random() - 0.5) * 200;
        positions[i3 + 2] = (Math.random() - 0.5) * 200;

        const colorChoice = Math.random();
        if (colorChoice < 0.7) {
            colors[i3] = 1; colors[i3 + 1] = 1; colors[i3 + 2] = 1;
        } else if (colorChoice < 0.85) {
            colors[i3] = 1; colors[i3 + 1] = 0.42; colors[i3 + 2] = 0.62;
        } else {
            colors[i3] = 0.5; colors[i3 + 1] = 0.7; colors[i3 + 2] = 1;
        }
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starsGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const starsMaterial = new THREE.PointsMaterial({
        size: 0.5,
        vertexColors: true,
        transparent: true,
        opacity: 0.8
    });

    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);
    state.three.stars = stars;
}

function createPlanets(scene) {
    // Planeta rosa
    const planet1Geometry = new THREE.SphereGeometry(12, 32, 32);
    const planet1Material = new THREE.MeshBasicMaterial({
        color: 0xff6b9d,
        transparent: true,
        opacity: 0.15
    });
    const planet1 = new THREE.Mesh(planet1Geometry, planet1Material);
    planet1.position.set(-50, 25, -70);
    scene.add(planet1);
    state.three.planets.push(planet1);

    // Planeta azul
    const planet2Geometry = new THREE.SphereGeometry(6, 32, 32);
    const planet2Material = new THREE.MeshBasicMaterial({
        color: 0x6b9dff,
        transparent: true,
        opacity: 0.12
    });
    const planet2 = new THREE.Mesh(planet2Geometry, planet2Material);
    planet2.position.set(60, -15, -50);
    scene.add(planet2);
    state.three.planets.push(planet2);
}

function animateThree() {
    if (state.three.animationId) {
        cancelAnimationFrame(state.three.animationId);
    }

    function animate() {
        state.three.animationId = requestAnimationFrame(animate);

        const { renderer, scene, camera, stars } = state.three;
        
        if (!renderer || !scene || !camera) return;

        if (stars) {
            stars.rotation.y += 0.0001;
        }

        renderer.render(scene, camera);
    }
    
    animate();
}

// =============================================
// PARTÍCULAS DEL CURSOR
// =============================================

function createCursorParticles() {
    const container = document.createElement('div');
    container.className = 'cursor-particles';
    container.id = 'cursorParticles';
    document.body.appendChild(container);
    state.particles.container = container;
}

function setupCursorParticles() {
    if (!state.particles.container) return;
    
    // Solo en desktop
    if ('ontouchstart' in window) return;
    
    let lastTime = 0;
    const throttleMs = 30;
    
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTime < throttleMs) return;
        lastTime = now;
        
        if (state.particles.enabled && Math.random() > 0.7) {
            createParticle(e.clientX, e.clientY);
        }
    });
}

function createParticle(x, y) {
    if (!state.particles.container) return;
    
    const particle = document.createElement('div');
    particle.className = 'cursor-particle';
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    
    state.particles.container.appendChild(particle);
    
    setTimeout(() => particle.remove(), 1000);
}

// =============================================
// CURSOR PERSONALIZADO
// =============================================

function setupCustomCursor() {
    const cursor = elements.cursor;
    if (!cursor || 'ontouchstart' in window) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function updateCursor() {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;
        
        cursorX += dx * 0.15;
        cursorY += dy * 0.15;
        
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;
        
        requestAnimationFrame(updateCursor);
    }
    updateCursor();

    $$('.hub-item, .nav-btn, .back-btn, .fullscreen-btn, .audio-btn, .song-card, .gallery-item, .play-btn').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
    });

    document.addEventListener('mousedown', () => cursor.classList.add('clicking'));
    document.addEventListener('mouseup', () => cursor.classList.remove('clicking'));
}

// =============================================
// NAVEGACIÓN CON TRANSICIONES
// =============================================

function showSection(sectionId) {
    if (sectionId !== 'magazine' && state.currentSection === 'magazine') {
        unlockMagazineOrientation();
    }

    // Crear overlay de transición
    const transition = document.createElement('div');
    transition.className = 'section-transition';
    document.body.appendChild(transition);
    
    // Activar transición
    requestAnimationFrame(() => {
        transition.classList.add('active');
    });
    
    setTimeout(() => {
        // Ocultar todas las secciones
        $$('.section, .hub').forEach(section => {
            section.classList.add('hidden');
            section.style.opacity = '0';
        });
        
        // Mostrar la sección deseada
        const targetSection = $(`#${sectionId}-section`) || $(`#${sectionId}`);
        if (targetSection) {
            targetSection.classList.remove('hidden');
            requestAnimationFrame(() => {
                targetSection.style.opacity = '1';
            });
            state.currentSection = sectionId;
        }
        
        // Desactivar transición
        transition.classList.remove('active');
        
        setTimeout(() => transition.remove(), 500);
    }, 300);
}

// =============================================
// EVENT LISTENERS
// =============================================

function setupEventListeners() {
    // Hub items con efecto ripple
    $$('.hub-item').forEach(item => {
        item.addEventListener('click', function(e) {
            createRipple(e, this);
            const section = this.dataset.section;
            if (section === 'magazine') {
                enterFullscreen();
            }
            setTimeout(() => showSection(section), 150);
            playClickSound();
        });
    });

    // Back buttons
    $$('.back-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            createRipple(e, this);
            const target = this.dataset.back;
            setTimeout(() => showSection(target), 150);
            playClickSound();
        });
    });

    // Fullscreen
    elements.fullscreenBtn?.addEventListener('click', toggleFullscreen);

    // Audio control
    elements.audioBtn?.addEventListener('click', toggleAudio);
    elements.songMusic?.addEventListener('ended', finishSong);

    // Magazine
    setupMagazineEvents();

    // Gallery
    setupGalleryEvents();

    // Finale restart
    $('#restartBtn')?.addEventListener('click', () => {
        showSection('hub');
        resetFinale();
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboard);
}

function createRipple(e, element) {
    const rect = element.getBoundingClientRect();
    const ripple = document.createElement('span');
    
    ripple.style.cssText = `
        position: absolute;
        width: 100px;
        height: 100px;
        background: rgba(255, 107, 157, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
        left: ${e.clientX - rect.left - 50}px;
        top: ${e.clientY - rect.top - 50}px;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Añadir estilo de ripple
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to { transform: scale(4); opacity: 0; }
    }
`;
document.head.appendChild(rippleStyle);

function toggleFullscreen() {
    if (document.fullscreenElement) {
        const exitFullscreen = document.exitFullscreen;
        if (typeof exitFullscreen !== 'function') return;

        const result = exitFullscreen.call(document);
        if (result && typeof result.catch === 'function') {
            result.catch(error => console.warn('No se pudo salir de pantalla completa:', error));
        }
        return;
    }

    enterFullscreen();
}

function enterFullscreen() {
    const requestOrientation = () => {
        lockMagazineOrientation();
    };
    const requestFullscreen = document.documentElement.requestFullscreen;
    if (document.fullscreenElement || typeof requestFullscreen !== 'function') {
        requestOrientation();
        return;
    }

    try {
        const result = requestFullscreen.call(document.documentElement);
        if (result && typeof result.catch === 'function') {
            result.then(requestOrientation).catch(error => {
                if (error.name !== 'NotAllowedError') {
                    console.warn('No se pudo activar la pantalla completa:', error);
                }
            });
        }
    } catch (error) {
        console.warn('No se pudo activar la pantalla completa:', error);
    }
}

function lockMagazineOrientation() {
    if (!window.matchMedia('(max-width: 768px)').matches || !screen.orientation?.lock) return;

    try {
        const result = screen.orientation.lock('landscape');
        if (result && typeof result.catch === 'function') {
            result.catch(error => {
                if (!['NotAllowedError', 'NotSupportedError', 'InvalidStateError'].includes(error.name)) {
                    console.warn('No se pudo cambiar la orientación del libro:', error);
                }
            });
        }
    } catch (error) {
        if (!['NotAllowedError', 'NotSupportedError', 'InvalidStateError'].includes(error.name)) {
            console.warn('No se pudo cambiar la orientación del libro:', error);
        }
    }
}

function unlockMagazineOrientation() {
    if (typeof screen.orientation?.unlock === 'function') {
        screen.orientation.unlock();
    }
}

function toggleAudio() {
    const audioOn = elements.audioBtn?.querySelector('.audio-on');
    const audioOff = elements.audioBtn?.querySelector('.audio-off');
    
    if (state.audio.isMuted) {
        state.audio.isMuted = false;
        audioOn?.classList.remove('hidden');
        audioOff?.classList.add('hidden');
        if (state.audio.currentSong !== null) {
            elements.songMusic?.play().catch(logAudioError);
            state.audio.isPlaying = true;
            $$('.play-btn').forEach((button, index) => {
                button.classList.toggle('playing', index === state.audio.currentSong);
            });
        } else {
            startBackgroundMusic();
        }
    } else {
        state.audio.isMuted = true;
        elements.backgroundMusic?.pause();
        elements.songMusic?.pause();
        state.audio.isPlaying = false;
        $$('.play-btn').forEach(button => button.classList.remove('playing'));
        audioOn?.classList.add('hidden');
        audioOff?.classList.remove('hidden');
    }
}

function startBackgroundMusic() {
    if (state.audio.isMuted || state.audio.currentSong !== null || !elements.backgroundMusic) return;

    elements.backgroundMusic.play().catch(logAudioError);
}

function logAudioError(error) {
    if (error.name !== 'NotAllowedError') {
        console.warn('No se pudo reproducir el audio:', error);
    }
}

function handleKeyboard(e) {
    if (state.currentSection === 'magazine' && state.magazine.isOpen) {
        if (e.key === 'ArrowLeft') prevPage();
        if (e.key === 'ArrowRight') nextPage();
    }

    if (e.key === 'Escape') {
        if (state.currentSection !== 'hub' && state.currentSection !== 'finale') {
            showSection('hub');
        }
    }
}

// =============================================
// REVISTA CSS 3D
// =============================================

function buildMagazinePages(magazine) {
    const coverFront = CONFIG.magazine.pages.find(page => page.type === 'cover-front');
    const coverBack = CONFIG.magazine.pages.find(page => page.type === 'cover-back');
    const innerPages = CONFIG.magazine.pages.filter(page => !page.type);
    const totalPages = CONFIG.magazine.pageCount;
    const contentPages = Array.from(
        { length: totalPages },
        (_, index) => innerPages[index % innerPages.length]
    );
    const sheetSources = [coverFront, ...contentPages, coverBack];
    const fragment = document.createDocumentFragment();

    magazine.replaceChildren();

    for (let sheetIndex = 0; sheetIndex < sheetSources.length / 2; sheetIndex++) {
        const frontSource = sheetSources[sheetIndex * 2];
        const backSource = sheetSources[sheetIndex * 2 + 1];
        const page = document.createElement('div');
        page.className = 'page';
        page.dataset.page = String(sheetIndex + 1);
        page.dataset.firstPage = String(Math.max(1, sheetIndex * 2));
        page.style.zIndex = String(sheetSources.length / 2 - sheetIndex);
        page.style.setProperty('--page-index', String(sheetIndex));

        if (sheetIndex === 0) page.classList.add('cover-front');
        if (sheetIndex === sheetSources.length / 2 - 1) page.classList.add('cover-back');

        const front = document.createElement('div');
        front.className = 'page-front';
        const frontImage = document.createElement('img');
        frontImage.src = frontSource.src;
        frontImage.alt = sheetIndex === 0
            ? 'Portada'
            : sheetIndex * 2 === totalPages
                ? `Página ${totalPages}`
                : `Página ${sheetIndex * 2}`;
        front.appendChild(frontImage);
        page.appendChild(front);

        const back = document.createElement('div');
        back.className = 'page-back';
        const backImage = document.createElement('img');
        backImage.src = backSource.src;
        backImage.alt = sheetIndex === 0
            ? 'Página 1'
            : sheetIndex === sheetSources.length / 2 - 1
                ? 'Contraportada'
                : `Página ${sheetIndex * 2 + 1}`;
        back.appendChild(backImage);
        page.appendChild(back);
        fragment.appendChild(page);
    }

    magazine.appendChild(fragment);
}

function setupMagazineEvents() {
    const magazine = elements.magazine;
    if (!magazine) return;

    buildMagazinePages(magazine);
    magazine.style.setProperty('--page-turn-speed', `${CONFIG.magazine.pageTurnSpeed}ms`);
    const pages = magazine.querySelectorAll('.page');
    state.magazine.totalSheets = pages.length;

    // Actualizar indicador
    $('#totalPages').textContent = state.magazine.totalPages;

    // Click para abrir
    magazine.addEventListener('click', (e) => {
        if (!state.magazine.isOpen) {
            openMagazine();
        }
    });

    // Botones de navegación
    $('#prevPage')?.addEventListener('click', (e) => {
        e.stopPropagation();
        prevPage();
    });

    $('#nextPage')?.addEventListener('click', (e) => {
        e.stopPropagation();
        nextPage();
    });

    // Touch events mejorados
    let touchStartX = 0;
    let touchStartY = 0;
    let isSwipe = false;

    magazine.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        isSwipe = false;
    }, { passive: true });

    magazine.addEventListener('touchmove', (e) => {
        if (!isSwipe && Math.abs(e.touches[0].clientX - touchStartX) > 20) {
            isSwipe = true;
        }
    }, { passive: true });

    magazine.addEventListener('touchend', (e) => {
        const diffX = touchStartX - e.changedTouches[0].clientX;
        const diffY = Math.abs(touchStartY - e.changedTouches[0].clientY);
        
        // Solo procesar si es swipe horizontal
        if (isSwipe && Math.abs(diffX) > Math.abs(diffY)) {
            if (!state.magazine.isOpen) {
                openMagazine();
            } else if (Math.abs(diffX) > 40) {
                if (diffX > 0) {
                    nextPage();
                } else {
                    prevPage();
                }
            }
        } else if (!state.magazine.isOpen && Math.abs(diffX) < 10 && Math.abs(diffY) < 10) {
            // Tap simple para abrir
            openMagazine();
        }
    }, { passive: true });
}

function openMagazine() {
    elements.magazine.classList.add('open', 'opened');
    elements.magazineHint?.classList.add('hidden');
    elements.magazineControls?.classList.add('visible');
    elements.magazineProgress?.classList.add('visible');
    state.magazine.isOpen = true;

    setTimeout(() => {
        if (state.currentSection === 'magazine' && state.magazine.isOpen && state.magazine.currentPage === 0) {
            nextPage();
        }
    }, 650);
}

function closeMagazine() {
    elements.magazine?.classList.remove('open', 'opened');
    elements.magazineHint?.classList.remove('hidden');
    elements.magazineControls?.classList.remove('visible');
    elements.magazineProgress?.classList.remove('visible');
    state.magazine.isOpen = false;
}

function prevPage() {
    if (state.magazine.isAnimating) return;
    if (state.magazine.currentPage <= 0) return;
    state.magazine.currentPage--;
    updateMagazineView();
    playPageTurnSound();
    saveProgress();
}

function nextPage() {
    if (state.magazine.isAnimating) return;
    const pages = elements.magazine?.querySelectorAll('.page');
    if (!pages) return;

    if (state.magazine.currentPage >= pages.length) {
        return;
    }

    state.magazine.currentPage++;
    updateMagazineView();
    playPageTurnSound();
    saveProgress();

    if (state.magazine.currentPage >= pages.length) {
        setTimeout(() => {
            if (state.magazine.currentPage >= pages.length && state.currentSection === 'magazine') {
                startFinale();
            }
        }, 1200);
    }
}

function updateMagazineView() {
    const pages = elements.magazine?.querySelectorAll('.page');
    if (!pages) return;

    const currentEl = $('#currentPage');
    const prevBtn = $('#prevPage');
    const nextBtn = $('#nextPage');
    const turningPages = [];
    pages.forEach((page, index) => {
        const shouldFlip = index < state.magazine.currentPage;
        const isFlipped = page.classList.contains('flipped');

        if (shouldFlip !== isFlipped) {
            const turnClass = shouldFlip ? 'turning-forward' : 'turning-back';
            page.style.zIndex = String(pages.length + 1);
            page.classList.add(turnClass);
            page.classList.toggle('flipped', shouldFlip);
            turningPages.push({ page, turnClass, index, shouldFlip });
        } else {
            page.style.zIndex = String(shouldFlip ? index + 1 : pages.length - index);
        }
    });

    state.magazine.isAnimating = turningPages.length > 0;
    let pendingTurns = turningPages.length;
    const updateNavigation = () => {
        if (prevBtn) prevBtn.disabled = state.magazine.currentPage <= 0 || state.magazine.isAnimating;
        if (nextBtn) nextBtn.disabled = state.magazine.currentPage >= pages.length || state.magazine.isAnimating;
    };

    turningPages.forEach(({ page, turnClass, index, shouldFlip }) => {
        let completed = false;
        let fallbackTimer;
        const finishTurn = () => {
            if (completed) return;
            completed = true;
            clearTimeout(fallbackTimer);
            page.classList.remove(turnClass);
            page.style.zIndex = String(shouldFlip ? index + 1 : pages.length - index);
            pendingTurns--;
            if (pendingTurns === 0) {
                state.magazine.isAnimating = false;
                updateNavigation();
                if (state.magazine.currentPage === 0 && state.magazine.isOpen) {
                    closeMagazine();
                }
            }
        };

        page.addEventListener('animationend', finishTurn, { once: true });
        fallbackTimer = setTimeout(finishTurn, CONFIG.magazine.pageTurnSpeed + 150);
    });

    if (currentEl) {
        if (state.magazine.currentPage === 0) {
            currentEl.textContent = 'Portada';
        } else if (state.magazine.currentPage >= pages.length) {
            currentEl.textContent = String(state.magazine.totalPages);
        } else {
            const firstVisiblePage = (state.magazine.currentPage - 1) * 2 + 1;
            const lastVisiblePage = Math.min(firstVisiblePage + 1, state.magazine.totalPages);
            currentEl.textContent = `${firstVisiblePage}-${lastVisiblePage}`;
        }
    }
    updateNavigation();

    // Actualizar barra de progreso
    const progress = Math.min(state.magazine.currentPage * 2, state.magazine.totalPages) / state.magazine.totalPages * 100;
    if (elements.magazineProgressBar) {
        elements.magazineProgressBar.style.width = `${progress}%`;
    }
}

// =============================================
// GUARDAR/CARGAR PROGRESO
// =============================================

function saveProgress() {
    try {
        localStorage.setItem('ivanna_page', state.magazine.currentPage);
        localStorage.setItem('ivanna_visited', 'true');
    } catch (e) {}
}

function loadProgress() {
    try {
        const savedPage = localStorage.getItem('ivanna_page');
        if (savedPage) {
            // Opcional: restaurar página
            // state.magazine.currentPage = parseInt(savedPage);
        }
    } catch (e) {}
}

// =============================================
// GALERÍA
// =============================================

function loadGallery() {
    const grid = elements.galleryGrid;
    if (!grid) return;

    grid.innerHTML = '';

    CONFIG.gallery.images.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.dataset.index = index;

        item.innerHTML = `
            <img src="${image.src}" alt="Foto ${index + 1}" loading="lazy">
            ${image.caption ? `<div class="gallery-item-caption">${image.caption}</div>` : ''}
        `;

        item.addEventListener('click', () => openGalleryModal(index));
        grid.appendChild(item);
    });
}

function setupGalleryEvents() {
    const modal = elements.galleryModal;
    if (!modal) return;

    $('#modalClose')?.addEventListener('click', closeGalleryModal);
    
    $('#modalPrev')?.addEventListener('click', () => {
        state.gallery.currentIndex = Math.max(0, state.gallery.currentIndex - 1);
        updateGalleryModal();
    });

    $('#modalNext')?.addEventListener('click', () => {
        state.gallery.currentIndex = Math.min(
            CONFIG.gallery.images.length - 1,
            state.gallery.currentIndex + 1
        );
        updateGalleryModal();
    });

    modal.querySelector('.modal-backdrop')?.addEventListener('click', closeGalleryModal);

    // Touch swipe en modal
    let touchStartX = 0;
    modal.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });

    modal.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                state.gallery.currentIndex = Math.min(CONFIG.gallery.images.length - 1, state.gallery.currentIndex + 1);
            } else {
                state.gallery.currentIndex = Math.max(0, state.gallery.currentIndex - 1);
            }
            updateGalleryModal();
        }
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
        if (modal.classList.contains('hidden')) return;
        
        if (e.key === 'Escape') closeGalleryModal();
        if (e.key === 'ArrowLeft') $('#modalPrev')?.click();
        if (e.key === 'ArrowRight') $('#modalNext')?.click();
    });
}

function openGalleryModal(index) {
    state.gallery.currentIndex = index;
    updateGalleryModal();
    elements.galleryModal.classList.remove('hidden');
}

function closeGalleryModal() {
    elements.galleryModal.classList.add('hidden');
}

function updateGalleryModal() {
    const image = CONFIG.gallery.images[state.gallery.currentIndex];
    $('#modalImage').src = image.src;
    $('#modalCaption').textContent = image.caption || '';
}

// =============================================
// CANCIONES
// =============================================

function loadSongs() {
    const list = elements.songsList;
    if (!list) return;

    list.innerHTML = '';

    CONFIG.songs.items.forEach((song, index) => {
        const card = document.createElement('div');
        card.className = 'song-card';
        card.innerHTML = `
            <img class="song-cover" src="${song.cover}" alt="${song.title}">
            <div class="song-info">
                <h3 class="song-title">${song.title}</h3>
                <p class="song-artist">${song.artist}</p>
                ${song.note ? `<p class="song-note">"${song.note}"</p>` : ''}
            </div>
            <button class="play-btn" data-index="${index}">▶</button>
        `;

        card.querySelector('.play-btn')?.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleSong(index, e.target);
        });

        list.appendChild(card);
    });
}

function toggleSong(index, btn) {
    const song = CONFIG.songs.items[index];
    if (!song) return;

    if (state.audio.currentSong === index) {
        elements.songMusic?.pause();
        state.audio.isPlaying = false;
        state.audio.currentSong = null;
        $$('.play-btn').forEach(button => button.classList.remove('playing'));
        startBackgroundMusic();
        return;
    }

    elements.backgroundMusic?.pause();
    if (!elements.songMusic) return;

    elements.songMusic.src = song.audioSrc;
    state.audio.currentSong = index;
    state.audio.isPlaying = !state.audio.isMuted;
    $$('.play-btn').forEach(button => button.classList.remove('playing'));

    if (state.audio.isMuted) return;

    elements.songMusic.play().catch(logAudioError);
    btn.classList.add('playing');
}

function finishSong() {
    state.audio.isPlaying = false;
    state.audio.currentSong = null;
    $$('.play-btn').forEach(button => button.classList.remove('playing'));
    startBackgroundMusic();
}

// =============================================
// FINAL CINEMATOGRÁFICO
// =============================================

function startFinale() {
    showSection('finale');
    
    setTimeout(() => {
        runFinaleSequence();
    }, 600);
}

function runFinaleSequence() {
    const magazine = $('#finaleMagazine');
    const message = $('#finaleMessage');
    const book = createFinaleBook();
    const pages = book.querySelectorAll('.page');

    magazine?.replaceChildren(book);
    magazine?.classList.remove('hidden', 'fading');
    magazine?.classList.add('visible');
    animateFinalePages(pages);

    setTimeout(() => magazine?.classList.add('fading'), 4300);

    setTimeout(() => {
        clearInterval(state.finale.pageTurnInterval);
        state.finale.pageTurnInterval = null;
        magazine?.classList.add('hidden');
        message?.classList.remove('hidden');
        typewriterEffect();
        createFloatingHearts();
    }, 5700);
}

function createFinaleBook() {
    const book = elements.magazine.cloneNode(true);
    book.removeAttribute('id');
    book.className = 'finale-book';

    const pages = book.querySelectorAll('.page');
    pages.forEach((page, index) => {
        page.classList.remove('flipped', 'turning-forward', 'turning-back');
        page.style.zIndex = String(pages.length - index);
    });

    return book;
}

function animateFinalePages(pages) {
    const turnPage = () => {
        const index = state.finale.pageIndex;
        const page = pages[index];
        const shouldFlip = !page.classList.contains('flipped');
        const turnClass = shouldFlip ? 'turning-forward' : 'turning-back';

        page.style.zIndex = String(pages.length + 1);
        page.classList.add(turnClass);
        page.classList.toggle('flipped', shouldFlip);
        page.addEventListener('animationend', () => {
            page.classList.remove(turnClass);
            page.style.zIndex = String(shouldFlip ? index + 1 : pages.length - index);
        }, { once: true });

        state.finale.pageIndex = (index + 1) % pages.length;
    };

    state.finale.pageIndex = 0;
    turnPage();
    state.finale.pageTurnInterval = setInterval(turnPage, 130);
}

function typewriterEffect() {
    const mainMessage = $('#mainMessage');
    const closingMessage = $('#closingMessage');
    const text = CONFIG.finale.mainText;

    mainMessage.classList.add('typing');

    let charIndex = 0;
    const interval = setInterval(() => {
        if (charIndex <= text.length) {
            mainMessage.textContent = text.substring(0, charIndex);
            charIndex++;
        } else {
            clearInterval(interval);
            setTimeout(() => {
                closingMessage.textContent = CONFIG.finale.closingText;
            }, 800);
        }
    }, CONFIG.finale.typewriterSpeed);
}

function createFloatingHearts() {
    const container = document.createElement('div');
    container.className = 'floating-hearts';
    $('.finale-stage')?.appendChild(container);

    for (let i = 0; i < 25; i++) {
        setTimeout(() => createSingleHeart(container), i * 120);
    }

    state.finale.heartInterval = setInterval(() => createSingleHeart(container), 200);
}

function createSingleHeart(container) {
    const heart = document.createElement('span');
    heart.className = 'heart';
    heart.textContent = '💗';
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDuration = `${4 + Math.random() * 2}s`;
    heart.style.fontSize = `${1 + Math.random() * 1.2}rem`;
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
}

function resetFinale() {
    const magazine = $('#finaleMagazine');
    const message = $('#finaleMessage');
    const mainMessage = $('#mainMessage');
    const closingMessage = $('#closingMessage');

    clearInterval(state.finale.pageTurnInterval);
    clearInterval(state.finale.heartInterval);
    state.finale.pageTurnInterval = null;
    state.finale.heartInterval = null;
    state.finale.pageIndex = 0;
    magazine?.classList.remove('visible', 'fading', 'hidden');
    magazine?.replaceChildren();
    message?.classList.add('hidden');
    
    if (mainMessage) mainMessage.textContent = '';
    if (closingMessage) closingMessage.textContent = '';
    
    $('.floating-hearts')?.remove();

    // Resetear revista
    state.magazine.currentPage = 0;
    state.magazine.isOpen = false;
    state.magazine.isAnimating = false;
    
    const pages = elements.magazine?.querySelectorAll('.page');
    pages?.forEach((page, index) => {
        page.classList.remove('flipped', 'turning-forward', 'turning-back');
        page.style.zIndex = String(pages.length - index);
    });
    
    elements.magazine?.classList.remove('open', 'opened');
    elements.magazineHint?.classList.remove('hidden');
    elements.magazineControls?.classList.remove('visible');
    elements.magazineProgress?.classList.remove('visible');
    
    updateMagazineView();
}

// =============================================
// SECRETOS / EASTER EGGS
// =============================================

function setupSecrets() {
    // Click secreto múltiple
    document.addEventListener('click', (e) => {
        const now = Date.now();
        
        if (now - state.secrets.lastClickTime < 500) {
            state.secrets.clickCount++;
        } else {
            state.secrets.clickCount = 1;
        }
        state.secrets.lastClickTime = now;
        
        if (state.secrets.clickCount >= 7 && !state.secrets.foundSecrets.includes('rapidclick')) {
            state.secrets.foundSecrets.push('rapidclick');
            createHeartExplosion(e.clientX, e.clientY);
        }
    });

    // Doble click en título
    $('.hub-title')?.addEventListener('dblclick', () => {
        if (!state.secrets.foundSecrets.includes('titlesecret')) {
            state.secrets.foundSecrets.push('titlesecret');
            createConfetti();
        }
    });
}

function createHeartExplosion(x, y) {
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'easter-egg-heart';
        heart.textContent = '💗';
        heart.style.left = `${x}px`;
        heart.style.top = `${y}px`;
        heart.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 360}deg)`;
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1500);
    }
}

function createConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: hsl(${Math.random() * 360}, 70%, 60%);
            left: ${Math.random() * 100}vw;
            top: -10px;
            z-index: 9999;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            animation: confettiFall ${2 + Math.random() * 2}s linear forwards;
        `;
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// =============================================
// SONIDOS
// =============================================

function playPageTurnSound() {
    if (!elements.pageTurnSound || state.audio.isMuted) return;
    elements.pageTurnSound.currentTime = 0;
    elements.pageTurnSound.play().catch(() => {});
}

function playClickSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        gainNode.gain.value = 0.03;
        
        oscillator.start();
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.05);
        oscillator.stop(audioContext.currentTime + 0.05);
    } catch (e) {}
}

// =============================================
// ESTILOS DINÁMICOS
// =============================================

const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(dynamicStyles);

// =============================================
// EXPORTAR
// =============================================

window.IVANNA_CONFIG = CONFIG;
window.IVANNA_STATE = state;
