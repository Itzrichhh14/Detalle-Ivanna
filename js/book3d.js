/**
 * IVANNA - Libro 3D con Three.js
 * Versión simplificada y robusta
 */

class Book3D {
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            pages: options.pages || [],
            onPageTurn: options.onPageTurn || (() => {}),
            onBookOpen: options.onBookOpen || (() => {}),
            onBookClose: options.onBookClose || (() => {})
        };
        
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.bookGroup = null;
        this.pageMeshes = [];
        this.currentPage = 0;
        this.isOpen = false;
        this.isAnimating = false;
        
        // Verificar que Three.js está disponible
        if (typeof THREE === 'undefined') {
            console.warn('Three.js no está disponible');
            return;
        }
        
        this.init();
    }
    
    init() {
        try {
            this.createScene();
            this.createLights();
            this.createBook();
            this.setupEvents();
            this.animate();
        } catch (error) {
            console.error('Error inicializando Book3D:', error);
        }
    }
    
    createScene() {
        // Escena
        this.scene = new THREE.Scene();
        
        // Cámara
        const width = this.container.clientWidth || 400;
        const height = this.container.clientHeight || 500;
        
        this.camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
        this.camera.position.set(0, 0, 4);
        this.camera.lookAt(0, 0, 0);
        
        // Renderer
        this.renderer = new THREE.WebGLRenderer({ 
            antialias: true, 
            alpha: true 
        });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setClearColor(0x000000, 0);
        
        this.container.innerHTML = '';
        this.container.appendChild(this.renderer.domElement);
        
        // Resize
        window.addEventListener('resize', () => this.onResize());
    }
    
    createLights() {
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
        this.scene.add(ambientLight);
        
        const frontLight = new THREE.DirectionalLight(0xffffff, 0.8);
        frontLight.position.set(0, 0, 5);
        this.scene.add(frontLight);
        
        const pinkLight = new THREE.PointLight(0xff6b9d, 0.5);
        pinkLight.position.set(-3, 2, 3);
        this.scene.add(pinkLight);
    }
    
    createBook() {
        this.bookGroup = new THREE.Group();
        
        const pageWidth = 1.5;
        const pageHeight = 2.2;
        
        // Crear cada página
        this.options.pages.forEach((pageData, index) => {
            const page = this.createPage(pageWidth, pageHeight, pageData.src, index);
            page.position.x = 0;
            page.position.z = index * 0.005;
            page.userData.index = index;
            this.pageMeshes.push(page);
            this.bookGroup.add(page);
        });
        
        // Lomo
        const spineGeometry = new THREE.BoxGeometry(0.05, pageHeight, 0.02);
        const spineMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xff6b9d,
            roughness: 0.4
        });
        const spine = new THREE.Mesh(spineGeometry, spineMaterial);
        spine.position.x = -pageWidth / 2 - 0.025;
        this.bookGroup.add(spine);
        
        this.scene.add(this.bookGroup);
    }
    
    createPage(width, height, textureSrc, index) {
        const group = new THREE.Group();
        
        // Geometría de la página
        const geometry = new THREE.PlaneGeometry(width, height);
        
        // Material con textura
        let material;
        if (textureSrc) {
            const textureLoader = new THREE.TextureLoader();
            const texture = textureLoader.load(textureSrc);
            texture.colorSpace = THREE.SRGBColorSpace;
            material = new THREE.MeshStandardMaterial({
                map: texture,
                side: THREE.DoubleSide,
                roughness: 0.9
            });
        } else {
            material = new THREE.MeshStandardMaterial({
                color: 0xffc4d6,
                side: THREE.DoubleSide
            });
        }
        
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.x = width / 2;
        group.add(mesh);
        
        // Punto de pivote en el borde izquierdo
        group.position.x = -width / 2;
        
        return group;
    }
    
    setupEvents() {
        let startX = 0;
        let isDragging = false;
        
        this.renderer.domElement.addEventListener('click', (e) => {
            if (this.isAnimating) return;
            if (!this.isOpen) {
                this.openBook();
            }
        });
        
        this.renderer.domElement.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.clientX;
        });
        
        window.addEventListener('mousemove', (e) => {
            if (!isDragging || this.isAnimating || !this.isOpen) return;
            
            const deltaX = e.clientX - startX;
            if (Math.abs(deltaX) > 30) {
                if (deltaX < 0) {
                    this.nextPage();
                } else {
                    this.prevPage();
                }
                isDragging = false;
                startX = e.clientX;
            }
        });
        
        window.addEventListener('mouseup', () => {
            isDragging = false;
        });
        
        // Touch
        this.renderer.domElement.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });
        
        this.renderer.domElement.addEventListener('touchend', (e) => {
            const deltaX = startX - e.changedTouches[0].clientX;
            
            if (!this.isOpen && Math.abs(deltaX) < 10) {
                this.openBook();
            } else if (this.isOpen && Math.abs(deltaX) > 30) {
                if (deltaX > 0) {
                    this.nextPage();
                } else {
                    this.prevPage();
                }
            }
        }, { passive: true });
    }
    
    openBook() {
        if (this.isOpen || this.isAnimating) return;
        
        this.isOpen = true;
        this.isAnimating = true;
        
        // Animación de apertura
        const duration = 800;
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = this.easeOutCubic(progress);
            
            // Rotar el libro ligeramente
            this.bookGroup.rotation.y = -0.2 * eased;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                this.isAnimating = false;
                this.options.onBookOpen();
            }
        };
        
        requestAnimationFrame(animate);
    }
    
    nextPage() {
        if (this.isAnimating || this.currentPage >= this.pageMeshes.length - 1) return;
        
        this.isAnimating = true;
        const page = this.pageMeshes[this.currentPage];
        
        const duration = 600;
        const startTime = performance.now();
        const startRotation = page.rotation.y;
        const targetRotation = -Math.PI;
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = this.easeInOutCubic(progress);
            
            page.rotation.y = startRotation + (targetRotation - startRotation) * eased;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                this.currentPage++;
                this.isAnimating = false;
                this.options.onPageTurn(this.currentPage, this.pageMeshes.length);
                
                // Verificar si es la última página
                if (this.currentPage >= this.pageMeshes.length - 1) {
                    setTimeout(() => this.options.onBookClose(), 1500);
                }
            }
        };
        
        requestAnimationFrame(animate);
    }
    
    prevPage() {
        if (this.isAnimating || this.currentPage <= 0) return;
        
        this.isAnimating = true;
        this.currentPage--;
        const page = this.pageMeshes[this.currentPage];
        
        const duration = 600;
        const startTime = performance.now();
        const startRotation = page.rotation.y;
        const targetRotation = 0;
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = this.easeInOutCubic(progress);
            
            page.rotation.y = startRotation + (targetRotation - startRotation) * eased;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                this.isAnimating = false;
                this.options.onPageTurn(this.currentPage, this.pageMeshes.length);
            }
        };
        
        requestAnimationFrame(animate);
    }
    
    easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }
    
    easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }
    
    onResize() {
        if (!this.container || !this.camera || !this.renderer) return;
        
        const width = this.container.clientWidth || 400;
        const height = this.container.clientHeight || 500;
        
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }
    
    animate() {
        if (!this.renderer || !this.scene || !this.camera) return;
        
        requestAnimationFrame(() => this.animate());
        
        // Pequeña oscilación cuando está cerrado
        if (!this.isOpen && !this.isAnimating && this.bookGroup) {
            this.bookGroup.rotation.y = Math.sin(performance.now() * 0.001) * 0.03;
        }
        
        this.renderer.render(this.scene, this.camera);
    }
    
    reset() {
        this.pageMeshes.forEach((page, index) => {
            page.rotation.y = 0;
        });
        this.currentPage = 0;
        this.isOpen = false;
        if (this.bookGroup) {
            this.bookGroup.rotation.y = 0;
        }
    }
    
    dispose() {
        if (this.renderer) {
            this.renderer.dispose();
            if (this.container.contains(this.renderer.domElement)) {
                this.container.removeChild(this.renderer.domElement);
            }
        }
    }
}

// Exportar globalmente
window.Book3D = Book3D;
