// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

// Camera
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth/window.innerHeight,
    0.1,
    1000
);

camera.position.set(0,10,15);
camera.lookAt(0,0,0);

// Renderer
const renderer = new THREE.WebGLRenderer({
    antialias:true
});

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff,1);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff,1);
directionalLight.position.set(10,20,10);
scene.add(directionalLight);

// Ground
const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(30,30),
    new THREE.MeshPhongMaterial({color:0x55aa55})
);

ground.rotation.x = -Math.PI/2;
scene.add(ground);

// ====================
// MOBIL
// ====================

const car = new THREE.Group();

const body = new THREE.Mesh(
    new THREE.BoxGeometry(3,1,2),
    new THREE.MeshPhongMaterial({color:0x0066ff})
);

body.position.y = 1;
car.add(body);

const roof = new THREE.Mesh(
    new THREE.BoxGeometry(1.5,1,2),
    new THREE.MeshPhongMaterial({color:0x003399})
);

roof.position.set(0,2,0);
car.add(roof);

// roda
for(let i=-1;i<=1;i+=2){
    for(let j=-1;j<=1;j+=2){

        const wheel = new THREE.Mesh(
            new THREE.CylinderGeometry(0.4,0.4,0.5,32),
            new THREE.MeshPhongMaterial({color:0x000000})
        );

        wheel.rotation.z = Math.PI/2;
        wheel.position.set(i*1.2,0.5,j*1);

        car.add(wheel);
    }
}

scene.add(car);

// ====================
// BINTANG
// ====================

const star = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.8),
    new THREE.MeshPhongMaterial({
        color:0xffff00
    })
);

star.position.set(5,2,0);
scene.add(star);

// ====================
// SCORE
// ====================

let score = 0;
let gameStarted = false;

const scoreText =
document.getElementById("score");

// ====================
// RANDOM STAR
// ====================

function moveStar(){

    star.position.x =
    (Math.random()*20)-10;

    star.position.z =
    (Math.random()*20)-10;
}

// ====================
// KEYBOARD
// ====================

const keys = {};

window.addEventListener("keydown",(e)=>{
    keys[e.key.toLowerCase()] = true;
});

window.addEventListener("keyup",(e)=>{
    keys[e.key.toLowerCase()] = false;
});

// ====================
// BUTTON
// ====================

document.getElementById("startBtn")
.addEventListener("click",()=>{

    gameStarted = true;
});

document.getElementById("resetBtn")
.addEventListener("click",()=>{

    score = 0;
    scoreText.textContent = score;

    car.position.set(0,0,0);

    moveStar();
});

// ====================
// HOVER
// ====================

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

window.addEventListener("mousemove",(event)=>{

    mouse.x =
    (event.clientX/window.innerWidth)*2-1;

    mouse.y =
    -(event.clientY/window.innerHeight)*2+1;

});

// ====================
// ANIMATION
// ====================

function animate(){

    requestAnimationFrame(animate);

    if(gameStarted){

        const speed = 0.15;

        if(keys["w"])
            car.position.z -= speed;

        if(keys["s"])
            car.position.z += speed;

        if(keys["a"])
            car.position.x -= speed;

        if(keys["d"])
            car.position.x += speed;
    }

    // Rotasi bintang
    star.rotation.y += 0.03;

    // Gerakan naik turun
    star.position.y =
    2 + Math.sin(Date.now()*0.003)*0.5;

    // Hover
    raycaster.setFromCamera(mouse,camera);

    const intersects =
    raycaster.intersectObject(star);

    if(intersects.length > 0){

        star.material.color.set(0xff0000);

        star.scale.set(
            1.5,
            1.5,
            1.5
        );

    }else{

        star.material.color.set(0xffff00);

        star.scale.set(
            1,
            1,
            1
        );
    }

    // Collision
    const distance =
    car.position.distanceTo(
        star.position
    );

    if(distance < 2){

        score++;

        scoreText.textContent = score;

        moveStar();
    }

    renderer.render(scene,camera);
}

animate();

// Resize
window.addEventListener("resize",()=>{

    camera.aspect =
    window.innerWidth /
    window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
});