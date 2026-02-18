import{a as b,S as w,i as n}from"./assets/vendor-BK2FPhdO.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))i(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function s(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(e){if(e.ep)return;e.ep=!0;const r=s(e);fetch(e.href,r)}})();const S="54692886-adb24b69fdbda94a7cea063a4",q="https://pixabay.com/api/";async function P(t,o=1){const s={key:S,q:t,image_type:"photo",orientation:"horizontal",safesearch:!0,page:o,per_page:15};return(await b.get(q,{params:s})).data}const p=document.querySelector(".gallery"),m=document.querySelector(".loader"),h=document.querySelector(".load-more");let M=new w(".gallery a",{captionsData:"alt",captionDelay:250});function B(t){const o=t.map(({webformatURL:s,largeImageURL:i,tags:e,likes:r,views:a,comments:v,downloads:L})=>`
    <li class="gallery-item">
      <a class="gallery-link" href="${i}">
        <img class="gallery-image" src="${s}" alt="${e}" />
      </a>
      <div class="info">
        <div class="info-item">
          <p class="info-label">Likes</p>
          <p class="info-value">${r}</p>
        </div>
        <div class="info-item">
          <p class="info-label">Views</p>
          <p class="info-value">${a}</p>
        </div>
        <div class="info-item">
          <p class="info-label">Comments</p>
          <p class="info-value">${v}</p>
        </div>
        <div class="info-item">
          <p class="info-label">Downloads</p>
          <p class="info-value">${L}</p>
        </div>
      </div>
    </li>
  `).join("");p.insertAdjacentHTML("beforeend",o),M.refresh()}function $(){p.innerHTML=""}function E(){m.classList.remove("is-hidden")}function u(){m.classList.add("is-hidden")}function O(){h.classList.remove("is-hidden")}function l(){h.classList.add("is-hidden")}const d=document.querySelector(".form"),R=document.querySelector(".load-more");let g="",c=1,f=0;d.addEventListener("submit",x);R.addEventListener("click",H);async function x(t){t.preventDefault();const o=d.elements["search-text"].value.trim();if(!o){n.warning({title:"Warning",message:"Please enter a search query!",position:"topRight"});return}g=o,c=1,$(),l(),await y(),d.reset()}async function H(){c+=1,await y(),I()}async function y(){E();try{const t=await P(g,c);if(u(),t.hits.length===0){n.error({title:"Error",message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"}),l();return}f=t.totalHits,B(t.hits);const o=Math.ceil(f/15);c>=o?(l(),n.info({title:"Info",message:"We're sorry, but you've reached the end of search results.",position:"topRight"})):O()}catch(t){u(),l(),n.error({title:"Error",message:"Something went wrong. Please try again later!",position:"topRight"}),console.error(t)}}function I(){const t=document.querySelector(".gallery-item");if(t){const o=t.getBoundingClientRect().height;window.scrollBy({top:o*2,behavior:"smooth"})}}
//# sourceMappingURL=index.js.map
