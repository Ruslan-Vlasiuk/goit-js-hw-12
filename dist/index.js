import{a as m,S as g,i as n}from"./assets/vendor-B5nsgUv9.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const o of t.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function s(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function a(e){if(e.ep)return;e.ep=!0;const t=s(e);fetch(e.href,t)}})();const h="54692886-adb24b69fdbda94a7cea063a4",y="https://pixabay.com/api/";async function v(i){const r={key:h,q:i,image_type:"photo",orientation:"horizontal",safesearch:!0};return(await m.get(y,{params:r})).data}const d=document.querySelector(".gallery"),f=document.querySelector(".loader");let b=new g(".gallery a",{captionsData:"alt",captionDelay:250});function L(i){const r=i.map(({webformatURL:s,largeImageURL:a,tags:e,likes:t,views:o,comments:u,downloads:p})=>`
    <li class="gallery-item">
      <a class="gallery-link" href="${a}">
        <img class="gallery-image" src="${s}" alt="${e}" />
      </a>
      <div class="info">
        <div class="info-item">
          <p class="info-label">Likes</p>
          <p class="info-value">${t}</p>
        </div>
        <div class="info-item">
          <p class="info-label">Views</p>
          <p class="info-value">${o}</p>
        </div>
        <div class="info-item">
          <p class="info-label">Comments</p>
          <p class="info-value">${u}</p>
        </div>
        <div class="info-item">
          <p class="info-label">Downloads</p>
          <p class="info-value">${p}</p>
        </div>
      </div>
    </li>
  `).join("");d.insertAdjacentHTML("beforeend",r),b.refresh()}function S(){d.innerHTML=""}function w(){f.classList.remove("is-hidden")}function c(){f.classList.add("is-hidden")}const l=document.querySelector(".form");l.addEventListener("submit",P);function P(i){i.preventDefault();const r=l.elements["search-text"].value.trim();if(!r){n.warning({title:"Warning",message:"Please enter a search query!",position:"topRight"});return}S(),w(),v(r).then(s=>{if(c(),s.hits.length===0){n.error({title:"Error",message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}L(s.hits)}).catch(s=>{c(),n.error({title:"Error",message:"Something went wrong. Please try again later!",position:"topRight"}),console.error(s)}),l.reset()}
//# sourceMappingURL=index.js.map
