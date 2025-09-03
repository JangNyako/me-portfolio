gsap.registerPlugin(ScrollTrigger);

gsap.to(".box",{
    duration : 3,
    rotation : 360,
    scale : 2,
    scrollTrigger:{
        trigger : ".box",
        markers  : true,
        scrub : true
    }
})

const cursor = document.querySelector('.custom-cursor');

let mouseX = 0, mouseY = 0;
let posX = 0, posY = 0;

window.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animate() {
  // 부드럽게 현재 위치에서 목표 위치로 이동 (0.1은 속도 조절)
  posX += (mouseX - posX) * 0.1;
  posY += (mouseY - posY) * 0.1;

  cursor.style.left = posX + 'px';
  cursor.style.top = posY + 'px';

  requestAnimationFrame(animate);
}

animate();



console.clear();

gsap.registerPlugin(Draggable, InertiaPlugin, Flip);

let wheel = document.querySelector(".wheel"),
  images = gsap.utils.toArray(".wheel__card"),
  cards = gsap.utils.toArray(".wheel__card"),
  header = document.querySelector(".header"),
  currentCard; // keep track of last clicked card so we can put it back

const rotationSetter = gsap.quickSetter(images, "rotation", "deg");

function setup() {
  let radius = wheel.offsetWidth / 2,
    center = radius,
    slice = 360 / images.length,
    DEG2RAD = Math.PI / 180;
  gsap.set(images, {
    x: (i) => center + radius * Math.sin(i * slice * DEG2RAD),
    y: (i) => center - radius * Math.cos(i * slice * DEG2RAD),
    xPercent: -50,
    yPercent: -50
  });
}

setup();

let tl = gsap
  .timeline({
    defaults: {
      ease: "none",
      duration: images.length * 2,
      repeat: -1
    }
  })
  .to(wheel, {
    rotation: "-=360"
  })
  .to(
    images,
    {
      rotation: "+=360"
    },
    0
  );

window.addEventListener("resize", setup);
Draggable.create(wheel, {
  allowContextMenu: true,
  type: "rotation",
  trigger: wheel,
  inertia: true,
  snap: {
    rotation: gsap.utils.snap(360 / images.length)
  },
  onPress() {
    tl.kill();
  },
  onDrag() {
    rotationSetter(-this.rotation);
  },
  onThrowUpdate() {
    rotationSetter(-this.rotation);
  },
  onThrowComplete() {
    tl = gsap
      .timeline({
        defaults: {
          ease: "none",
          duration: images.length * 2,
          repeat: -1
        }
      })
      .to(wheel, {
        rotation: "-=360"
      })
      .to(
        images,
        {
          rotation: "+=360"
        },
        0
      );
  }
});

cards.forEach((card) => card.addEventListener("click", onClickCard));

header.addEventListener("click", closeCurrentCard);

function closeCurrentCard() {
  if (currentCard) {
    let img = header.querySelector("img"),
      state = Flip.getState(img);
    currentCard.appendChild(img);
    Flip.from(state, {
      ease: "power1.inOut",
      scale: true
    });
    currentCard = null;
  }
}

function onClickCard(e) {
  let card = e.target,
    image = card.querySelector("img");
  if (card !== currentCard) {
    closeCurrentCard();
    currentCard = card;
    let state = Flip.getState(image);
    header.appendChild(image);
    Flip.from(state, {
      duration: 0.6,
      scale: true,
      ease: "power1.inOut"
    });
  } else {
    closeCurrentCard();
  }
}
gsap.to(animatedText, {
        scrollTrigger: {
          trigger: animatedText,
          start: "top 85%",
          end: "top 35%",
          scrub: true,
        },
        textShadow: "6px 6px 10px rgba(255, 0, 0, 0.8), -6px -6px 10px rgba(0, 226, 57, 0.8)",
        opacity: 1,
        repeat: -1,
        repeatDelay: 0.2,
        duration: 0.1,
        yoyo: true,
      });