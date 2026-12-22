import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, Flip);
// Phone browser bars resize the window while scrolling; that must not rebuild the scene.
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, Flip, ScrollTrigger };
