import Script from "next/script";

/**
 * Runs before hydration to apply the saved theme from localStorage,
 * preventing a light/dark flash on first paint.
 */
export function ThemeInit() {
  const code = `(function(){try{var t=localStorage.getItem('ss-theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`;
  return (
    <Script id="ss-theme-init" strategy="beforeInteractive">
      {code}
    </Script>
  );
}
