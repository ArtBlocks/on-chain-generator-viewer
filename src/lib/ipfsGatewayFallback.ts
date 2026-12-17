/**
 * The IPFS gateway fallback script, the same one GenArt721GeneratorV0 emits from its
 * IPFS_GATEWAY_FALLBACK_SCRIPT constant (artblocks-contracts,
 * packages/contracts/contracts/generator/IpfsGatewayFallbackScript.sol, generated from
 * packages/contracts/scripts/generator-ipfs-gateway-fallback/ipfs-gateway-fallback.js).
 *
 * A project script may hard-code an IPFS gateway that has since gone offline or restricted
 * access. When a request for a content-addressed URL (https://<host>/ipfs/<cid>... or
 * https://<cid>.ipfs.<host>/...) fails, the script requests the same path once more from
 * tokenData.preferredIPFSGateway, the gateway the core contract sets. A CID is a hash of the
 * content, so the retry returns the same bytes.
 */
export const IPFS_GATEWAY_FALLBACK_SCRIPT = `<script>(()=>{if(window.__abIpfsGatewayFallback)return;window.__abIpfsGatewayFallback=1;const t="[A-Za-z0-9]{46,}",e=new RegExp("^https?://[^/?#]+/ipfs/("+t+".*)$"),n=new RegExp("^https?://("+t+")[.]ipfs[.][^/?#]+(/.*)?$"),r=()=>{try{const t=tokenData.preferredIPFSGateway;return t?String(t).replace(/[/]+$/,"")+"/":""}catch(t){return""}},o=t=>{let o;try{o=new URL(t,document.baseURI).href}catch(e){return[t]}const c=(t=>{let r=e.exec(t);return r?r[1]:(r=n.exec(t),r?r[1]+(r[2]||""):null)})(o),s=r();return c&&s&&s+c!==o?[o,s+c]:[t]},c=window.fetch;window.fetch=async function(t,e){const n="string"==typeof t?t:t instanceof URL?t.href:t&&t.url,r=n?o(n):[];if(r.length<2)return c.call(this,t,e);try{const n=await c.call(this,t,e);if(n.ok)return n}catch(t){}return c.call(this,r[1],e)};const s=(t,e)=>{const n=Object.getOwnPropertyDescriptor(t.prototype,"src");n&&n.set&&Object.defineProperty(t.prototype,"src",{configurable:!0,enumerable:n.enumerable,get(){return n.get.call(this)},set(t){const r=o(String(t));if(r.length<2)return n.set.call(this,t);const c=this,s=t=>{c.removeEventListener("error",s,!0),t.stopImmediatePropagation(),e(c,r[1],n)};c.addEventListener("error",s,!0),c.addEventListener("load",(()=>c.removeEventListener("error",s,!0)),{capture:!0,once:!0}),n.set.call(c,r[0])}})},i=(t,e,n)=>n.set.call(t,e);s(HTMLImageElement,i),s(HTMLMediaElement,i),s(HTMLSourceElement,i),s(HTMLScriptElement,((t,e,n)=>{const r=document.createElement("script");for(const e of t.attributes)"src"!==e.name&&r.setAttribute(e.name,e.value);r.onload=()=>t.dispatchEvent(new Event("load")),r.onerror=()=>t.dispatchEvent(new Event("error")),n.set.call(r,e),(t.parentNode||document.head).appendChild(r)}));const a=Element.prototype.setAttribute;Element.prototype.setAttribute=function(t,e){if("src"!==String(t).toLowerCase()||!(this instanceof HTMLImageElement||this instanceof HTMLMediaElement||this instanceof HTMLSourceElement||this instanceof HTMLScriptElement))return a.call(this,t,e);this.src=e};const l=window.Audio;l&&(window.Audio=function(t){const e=new l;return void 0!==t&&(e.src=t),e},window.Audio.prototype=l.prototype),new MutationObserver((t=>{const e=r();if(e)for(const n of t)for(const t of n.addedNodes){const n="SCRIPT"===t.tagName&&"importmap"!==t.type?t.textContent:"";if(!n||n.indexOf("import(")<0||document.querySelector("script[type=importmap]"))continue;const r={};for(const t of new Set(n.match(/https?:[/][/][A-Za-z0-9.:-]+[/]ipfs[/]/g)||[]))t!==e&&(r[t]=e);if(!Object.keys(r).length)continue;const o=document.createElement("script");o.type="importmap",o.textContent=JSON.stringify({imports:r}),t.parentNode.insertBefore(o,t)}})).observe(document.documentElement,{childList:!0,subtree:!0})})();</script>`;

const TOKEN_DATA_OPEN = "<script>let tokenData = JSON.parse(`";
const SCRIPT_CLOSE = "</script>";
const IMPORT_MAP_OPEN = '<script type="importmap">';
const PREFERRED_IPFS_GATEWAY = /"preferredIPFSGateway":"([^"]*)"/;

/**
 * Adds the IPFS gateway fallback script to a token's HTML where the generator would: right
 * after the token data script and any import map that follows it, when the token data sets a
 * preferred IPFS gateway. HTML that already has the script (from a generator that emits it),
 * or has no token data, is returned unchanged.
 */
export function withIpfsGatewayFallback(html: string): string {
  if (html.includes(IPFS_GATEWAY_FALLBACK_SCRIPT)) return html;
  const start = html.indexOf(TOKEN_DATA_OPEN);
  if (start < 0) return html;
  let end = html.indexOf(SCRIPT_CLOSE, start);
  if (end < 0) return html;
  end += SCRIPT_CLOSE.length;
  if (!PREFERRED_IPFS_GATEWAY.exec(html.slice(start, end))?.[1]) return html;
  if (html.startsWith(IMPORT_MAP_OPEN, end)) {
    const mapEnd = html.indexOf(SCRIPT_CLOSE, end);
    if (mapEnd >= 0) end = mapEnd + SCRIPT_CLOSE.length;
  }
  return html.slice(0, end) + IPFS_GATEWAY_FALLBACK_SCRIPT + html.slice(end);
}
