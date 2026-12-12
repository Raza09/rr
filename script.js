const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(window.AOS)AOS.init({once:true,disable:calm});
if(!calm&&window.Typed)new Typed('#role',{strings:['Embedded systems enthusiast','Firmware developer in the making','IoT and hardware builder'],typeSpeed:50,backSpeed:25,backDelay:1500,loop:true});
if(!calm&&window.VanillaTilt)VanillaTilt.init(document.querySelectorAll('[data-tilt]'),{max:4});
