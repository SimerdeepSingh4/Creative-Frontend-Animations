import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import './style.css'


gsap.registerPlugin(ScrollTrigger)

gsap.set(".imageDiv",{
  scale:0.3
})
gsap.set(".content",{
  gap:"120rem"
})


const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".page2",
    start:"top top",
    end:"top -100%",
    pin:true,
    scrub: true,
  }
});

tl.to(".imageDiv", {
  scale:1,
  ease:"power4.inOut",
 // start animation when ".box" enters the viewport
}).to(".content", {
  gap:"1.5rem",
}, '<', );