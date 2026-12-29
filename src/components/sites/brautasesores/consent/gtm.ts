/*
 * Google Tag Manager, gated by the cookie notice (see store.ts). Off until
 * NEXT_PUBLIC_GTM_ID is set at build time: without it nothing is added to the page.
 *
 * - Consent Mode v2 defaults are "denied" for everything except security.
 * - The container loads only once the visitor accepts "Estadísticas" or "Marketing".
 * - Later changes (footer link, tab or cookie policy button) update Consent Mode on the spot.
 */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";

const script = (id: string) => `(function(w,d){
w.dataLayer=w.dataLayer||[];function g(){w.dataLayer.push(arguments)}w.gtag=w.gtag||g;
var D="denied",G="granted",loaded=false;
g("consent","default",{ad_storage:D,ad_user_data:D,ad_personalization:D,analytics_storage:D,functionality_storage:D,personalization_storage:D,security_storage:G,wait_for_update:500});
g("set","ads_data_redaction",true);
function c(n){return d.cookie.indexOf("cmplz_"+n+"=allow")>-1}
function apply(){
var s=c("statistics"),m=c("marketing"),p=c("preferences");
g("consent","update",{analytics_storage:s?G:D,ad_storage:m?G:D,ad_user_data:m?G:D,ad_personalization:m?G:D,functionality_storage:p?G:D,personalization_storage:p?G:D});
if((s||m)&&!loaded){loaded=true;w.dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});var j=d.createElement("script");j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id=${id}";d.head.appendChild(j)}
}
if(d.cookie.indexOf("cmplz_banner-status=dismissed")>-1)apply();
w.addEventListener("cmplz_status_change",apply);
})(window,document);`;

/** Inline <head> script, or null while no container is configured. */
export const GTM_HEAD_SCRIPT = /^GTM-[A-Z0-9]+$/.test(GTM_ID) ? script(GTM_ID) : null;
