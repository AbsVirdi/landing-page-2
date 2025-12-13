ScrollTrigger.create({
  animation: gsap.to(".nav", {
    // y: "-5vh",
    scale: 0.8,
    borderRadius: "20px",
    backgroundColor: "rgba(255, 255, 255, .5)",
    // ypercent: -10,
    // duration: 15,
  }),
  scrub: true,
  trigger: ".section",
  start: "top 50%",
  end: "top 10%",
  // markers: true,
});

// gsap.from(".logo", {
//   x: "200px",
//   opacity: 0,
//   duration: 2,
// });

gsap.from(".hero div", {
  y: 50,
  opacity: 0,
  duration: 2,
});
