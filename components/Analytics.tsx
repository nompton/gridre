import Script from "next/script";

// Site-wide measurement: the GRID Websites Meta pixel and the shared GA4
// property, so leads can be traced to the site (and ad) that produced them.
// Never sends names, emails, phones or addresses: no advanced matching, and
// events carry only the form type and hostname. autoConfig is off so the
// pixel doesn't scrape button text or page metadata.
// window.gridTrackLead / gridTrackEstimate are called by lib/track.ts; a
// delegated listener counts tel: and sms: taps.
export const META_PIXEL_ID = "1665240617881550";
export const GA4_ID = "G-BVRTBJTTBH";

const INLINE = "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}\ngtag('js',new Date());gtag('config','G-BVRTBJTTBH');\n!function(f){if(f.fbq)return;var n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[]}(window);(function(){var L=function(s){var t=document.createElement('script');t.async=!0;t.src=s;(document.head||document.documentElement).appendChild(t)};var v=function(){L('https://www.googletagmanager.com/gtag/js?id=G-BVRTBJTTBH');L('https://connect.facebook.net/en_US/fbevents.js')};var w=function(){(window.requestIdleCallback||function(f){setTimeout(f,1)})(v,{timeout:4000})};document.readyState==='complete'?w():window.addEventListener('load',w,{once:!0})})();\nfbq('set','autoConfig',false,'1665240617881550');fbq('init','1665240617881550');fbq('trackSingle','1665240617881550','PageView');\nwindow.gridTrackLead=function(t){t=t||'contact';try{fbq('track','Lead',{content_name:t});gtag('event','generate_lead',{form_type:t,site_name:location.hostname});}catch(e){}};\nwindow.gridTrackEstimate=function(){try{gtag('event','home_value_estimate',{site_name:location.hostname});fbq('trackCustom','HomeValueEstimate');}catch(e){}};\ndocument.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href^=\"tel:\"],a[href^=\"sms:\"]');if(!a)return;var m=/^tel:/i.test(a.getAttribute('href'))?'call':'text';try{fbq('track','Contact');gtag('event','contact',{method:m,site_name:location.hostname});}catch(_){}},true);";

export default function Analytics() {
  return (
    <>
      <Script id="site-analytics" strategy="afterInteractive">
        {INLINE}
      </Script>
    </>
  );
}
