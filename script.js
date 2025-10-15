let path = `M 100 200 Q 750 200 1400 200`;
const finalPath = `M 100 200 Q 750 200 1400 200`;

const string = document.querySelector("#string");
const cursor = document.querySelector("#cursor");
const main = document.querySelector("#main");

main.addEventListener("mousemove", function (dets) {
  gsap.to(cursor, {
    x: dets.x,
    y: dets.y,
    duration: 1,
    ease: "back.out(1.7)",
  });
});

main.addEventListener("mouseenter", function () {
  gsap.to(cursor, {
    opacity: 1,
    scale: 1,
    duration: 0.3,
  });
});

main.addEventListener("mouseleave", function () {
  gsap.to(cursor, {
    opacity: 0,
    scale: 0,
    duration: 0.3,
  });
});

string.addEventListener("mousemove", function (dets) {
  path = `M 100 200 Q ${dets.x} ${dets.y} 1400 200`;

  gsap.to("svg path", {
    attr: { d: path },
    duration: 0.2,
    ease: "power3.out",
  });
});
string.addEventListener("mouseleave", function (dets) {
  gsap.to("svg path", {
    attr: { d: finalPath },
    duration: 1.5,
    ease: "elastic.out(2,0.2)",
  });
});

const tl = gsap.timeline({
  //   repeat: -1,
  //   yoyo: true,
});

tl.to("#box", {
  x: 300,
  duration: 1.5,
  //   delay: 1.5,
  rotate: 360,
  backgroundColor: "red",
  borderRadius: "50%",
  //   scale: 1.5,
  // repeat: -1,
  // yoyo: true,
});

tl.from("#page1 h1", {
  opacity: 0,
  duration: 1,
  delay: 2,
  stagger: 0.5,
});

gsap.to("#page2 h1", {
  transform: "translate(-90%)",
  scrollTrigger: {
    trigger: "#page2",
    scroller: "body",
    markers: true,
    scrub: 2,
    start: "top 0%",
    end: "top -150%",
    pin: true,
  },
});
