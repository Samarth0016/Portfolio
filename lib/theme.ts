/** localStorage key for the visitor's theme choice ("light" | "dark"). No key = follow the system. */
export const THEME_KEY = "theme";

/**
 * Inline script for <head> (app/layout.tsx). Runs before the page paints, so a
 * saved choice applies with no flash of the other theme. globals.css reads
 * data-theme on <html>; without it, prefers-color-scheme decides.
 */
export const THEME_INIT = `(function(){try{
var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});
if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t);
}catch(e){}})();`;
