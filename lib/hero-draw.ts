/**
 * Inline script for <head> (app/layout.tsx). It runs before the page paints:
 * on the first visit to the home page, and never with reduced motion, it adds
 * .is-drawing to <html> so the hero curve draws once (see .hero-cover in
 * globals.css). The class is removed after the draw, so coming back to the
 * page later shows the curve still.
 *
 * It lives in the root layout's <head>, not in the Hero component, because
 * React never runs a <script> it renders on the client.
 */
export const HERO_DRAW_ONCE = `(function(){try{
if(location.pathname!=="/")return;
var k="hero-drawn",d=document.documentElement;
if(localStorage.getItem(k)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
localStorage.setItem(k,"1");d.classList.add("is-drawing");
setTimeout(function(){d.classList.remove("is-drawing")},1200);
}catch(e){}})();`;
