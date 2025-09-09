"use client";
import Script from "next/script";

// このスクリプトは、サーバーがCookieを持っておらず、
// Client-Hintsも信頼できない初回のアクセスでのみ実行される想定

/**
    (() => {
        const docElement = document.documentElement;
        const classList = docElement.classList;
    try {

        
        // サーバーサイドでクラスが設定済みの場合は何もしない
        if (classList.contains('dark') || classList.contains('light')) {
        return;
        }

        // OSのカラースキームをチェックしてテーマを決定
        const theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        
        classList.add(theme);
        docElement.dataset.theme = theme;
    } catch (e) {
        classList.add('light'); 
    }
    })();
 */
const script = `(()=>{const t=document.documentElement,a=t.classList;try{if(a.contains("dark")||a.contains("light"))return;const e=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";a.add(e),t.dataset.theme=e}catch(t){a.add("light")}})();`;

export const CheckClientThemeScript = ({ nonce }: { nonce?: string }) => {
  return (
    // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document
    <Script
      {...(nonce ? { nonce } : {})}
      strategy='beforeInteractive'
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
};

