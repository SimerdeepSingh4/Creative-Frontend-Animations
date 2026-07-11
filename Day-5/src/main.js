import './style.css'
import { gsap } from 'gsap';

import { Draggable } from 'gsap/Draggable';
import { Flip } from 'gsap/Flip';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(Draggable, Flip, InertiaPlugin, ScrollTrigger, SplitText);

// Draggable.create('.box', {
//   bounds: '#app',
//   inertia: true,
// });

const gallery = document.querySelector('.imageGallery');
const preview = document.querySelector('.imageShow');
const images = document.querySelectorAll('.imageGallery img');

images.forEach((image) => {
  image.addEventListener('click', () => {
    const currentImage = preview.querySelector('img');
    const state = Flip.getState(image);
    const state2 = currentImage ? Flip.getState(currentImage) : null;

    if (currentImage && currentImage !== image) {
      gallery.appendChild(currentImage);
    }

    preview.appendChild(image);

    Flip.from(state, {
      duration: 1.3,
      ease: 'power3.inOut',
      absolute: true,
      scale: true,
    });

    if (state2) {
      Flip.from(state2, {
        duration: 1.3,
        ease: 'power3.inOut',
        absolute: true,
        scale: true,
      });
    }
  });
});