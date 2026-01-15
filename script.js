// Three.js Setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('threejs-canvas'), alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);

// Lighting
const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
scene.add(ambientLight);
const pointLight = new THREE.PointLight(0x00ffff, 1, 100);
pointLight.position.set(10, 10, 10);
scene.add(pointLight);

// Rotating Cube
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ color: 0x00ffff, emissive: 0x002222 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);
camera.position.z = 5;

// Particle System for Futuristic Effect
const particleGeometry = new THREE.BufferGeometry();
const particleCount = 1000;
const positions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 20;
}
particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const particleMaterial = new THREE.PointsMaterial({ color: 0xff00ff, size: 0.1 });
const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);

// Optional: Load a 3D Model (e.g., a robot from free GLTF sources)
const loader = new THREE.GLTFLoader();
loader.load('assets/models/robot.gltf', (gltf) => {
    gltf.scene.scale.set(0.5, 0.5, 0.5);
    gltf.scene.position.set(-2, -1, 0);
    scene.add(gltf.scene);
});

// Animation Loop
function animate() {
    requestAnimationFrame(animate);
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;
    particles.rotation.y += 0.005;
    renderer.render(scene, camera);
}
animate();

// GSAP Animations
gsap.from('.hero-overlay h2', { duration: 2, y: -50, opacity: 0, ease: 'power2.out' });
gsap.from('.cta-button', { duration: 2, scale: 0, delay: 1, ease: 'back.out(1.7)' });

// Dynamic Blog Loading
fetch('blog-data.json')
    .then(response => response.json())
    .then(data => {
        const grid = document.querySelector('.blog-grid');
        data.forEach(post => {
            const article = document.createElement('article');
            article.innerHTML = `
                <img src="assets/images/${post.image}" alt="${post.title}">
                <h3>${post.title}</h3>
                <p>${post.content}</p>
            `;
            grid.appendChild(article);
        });
    });

// Load More Button
document.getElementById('load-more').addEventListener('click', () => {
    // Add logic to load more posts or paginate
    alert('More posts loaded!'); // Placeholder
});

// Window Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});