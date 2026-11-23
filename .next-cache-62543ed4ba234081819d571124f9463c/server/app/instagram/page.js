(()=>{var e={};e.id=478,e.ids=[478],e.modules={2934:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external.js")},4580:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external.js")},5869:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external.js")},399:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},5315:e=>{"use strict";e.exports=require("path")},7360:e=>{"use strict";e.exports=require("url")},4429:(e,t,a)=>{"use strict";a.r(t),a.d(t,{GlobalError:()=>l.a,__next_app__:()=>p,originalPathname:()=>h,pages:()=>d,routeModule:()=>m,tree:()=>c}),a(6607),a(6531),a(996);var i=a(170),s=a(5002),r=a(3876),l=a.n(r),o=a(6299),n={};for(let e in o)0>["default","tree","pages","GlobalError","originalPathname","__next_app__","routeModule"].indexOf(e)&&(n[e]=()=>o[e]);a.d(t,n);let c=["",{children:["instagram",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(a.bind(a,6607)),"C:\\Users\\hp\\Downloads\\studio\\studio\\frontend\\app\\instagram\\page.jsx"]}]},{metadata:{icon:[async e=>(await Promise.resolve().then(a.bind(a,4519))).default(e)],apple:[],openGraph:[],twitter:[],manifest:void 0}}]},{layout:[()=>Promise.resolve().then(a.bind(a,6531)),"C:\\Users\\hp\\Downloads\\studio\\studio\\frontend\\app\\layout.jsx"],"not-found":[()=>Promise.resolve().then(a.t.bind(a,996,23)),"next/dist/client/components/not-found-error"],metadata:{icon:[async e=>(await Promise.resolve().then(a.bind(a,4519))).default(e)],apple:[],openGraph:[],twitter:[],manifest:void 0}}],d=["C:\\Users\\hp\\Downloads\\studio\\studio\\frontend\\app\\instagram\\page.jsx"],h="/instagram/page",p={require:a,loadChunk:()=>Promise.resolve()},m=new i.AppPageRouteModule({definition:{kind:s.x.APP_PAGE,page:"/instagram/page",pathname:"/instagram",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:c}})},8902:(e,t,a)=>{Promise.resolve().then(a.bind(a,3994)),Promise.resolve().then(a.t.bind(a,4080,23))},3994:(e,t,a)=>{"use strict";a.d(t,{default:()=>r});var i=a(7247),s=a(8964);function r({src:e,alt:t,title:a}){let[r,l]=(0,s.useState)(!1);return r?(0,i.jsxs)("span",{className:"social-tile-fallback",children:[i.jsx("span",{className:"social-tile-fallback-title",children:a}),i.jsx("span",{className:"social-tile-fallback-label",children:"Open on Instagram ↗"})]}):i.jsx("img",{src:e,alt:t,className:"social-post-cover",loading:"lazy",decoding:"async",onError:()=>l(!0)})}},6607:(e,t,a)=>{"use strict";a.r(t),a.d(t,{default:()=>o,metadata:()=>l});var i=a(2051),s=a(5827),r=a(8491);let l={title:"From the studio journal. | WebsitesbyKhaula Studio",description:"A few little squares of new work, ideas, and everything in between."};function o(){return i.jsx(s.Z,{title:"From the studio journal.",intro:"A few little squares of new work, ideas, and everything in between.",current:"/instagram",children:i.jsx(r.Z,{})})}},2091:(e,t,a)=>{"use strict";a.d(t,{Z:()=>r});var i=a(2051),s=a(1342);function r({title:e="Could we make something like this for you?",text:t="Tell me about your idea, even if it is still taking shape."}){return(0,i.jsxs)("aside",{className:"booking-prompt","aria-label":"Start your project",children:[(0,i.jsxs)("div",{children:[i.jsx("h2",{children:e}),i.jsx("p",{children:t})]}),i.jsx(s.Z,{href:"/enquire",variant:"primary",children:"Start your project"})]})}},8491:(e,t,a)=>{"use strict";a.d(t,{Z:()=>d});var i=a(2051),s=a(2605);let r=(0,a(5347).createProxy)(String.raw`C:\Users\hp\Downloads\studio\studio\frontend\components\SocialPostImage.jsx#default`);var l=a(2423);let o={reel:"Reel",carousel:"Carousel",post:"Post"};function n({type:e}){return"reel"===e?i.jsx("svg",{viewBox:"0 0 24 24",width:"12",height:"12","aria-hidden":"true",focusable:"false",children:i.jsx("path",{d:"M8 5v14l11-7z",fill:"currentColor"})}):"carousel"===e?(0,i.jsxs)("svg",{viewBox:"0 0 24 24",width:"12",height:"12","aria-hidden":"true",focusable:"false",children:[i.jsx("rect",{x:"7",y:"7",width:"13",height:"13",rx:"2.5",fill:"none",stroke:"currentColor",strokeWidth:"2"}),i.jsx("path",{d:"M4 16V6a2 2 0 0 1 2-2h10",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}):null}let c=`
.social-strip {
  list-style: none;
  margin: 2rem 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
}

.social-tile {
  display: block;
  color: inherit;
  text-decoration: none;
  border-radius: 20px;
  background: #fffaf3;
  border: 1px solid rgba(204, 125, 124, 0.25);
  overflow: hidden;
  transition: transform 0.35s ease, box-shadow 0.35s ease;
}

.social-tile:hover,
.social-tile:focus-visible {
  transform: translateY(-5px) rotate(-0.6deg);
  box-shadow: 0 18px 36px -18px rgba(204, 125, 124, 0.55);
}

.social-tile:focus-visible {
  outline: 2px solid #cc7d7c;
  outline-offset: 3px;
}

/* Every cover is the same shape, so the row stays even. Export covers at 1080x1350 (4:5). */
.social-tile-media {
  position: relative;
  display: block;
  aspect-ratio: 4 / 5;
  background: #ffc7c7;
  overflow: hidden;
}

.social-tile-media img {
  object-fit: cover;
  transition: transform 0.6s ease;
}

.social-tile:hover .social-tile-media img {
  transform: scale(1.04);
}

.social-tile-fallback {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 2rem 1.5rem 3rem;
  text-align: center;
  color: #a85f5e;
  background: linear-gradient(160deg, #f5efe6 0%, #ffc7c7 100%);
}

.social-tile-fallback-title {
  font-size: 1.5rem;
  line-height: 1.25;
}

.social-tile-fallback-label {
  position: absolute;
  bottom: 1.1rem;
  left: 0;
  right: 0;
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  opacity: 0.7;
}

/* Text-only tiles rotate through your three brand colours so they never look identical. */
.social-strip-item:nth-child(3n + 2) .social-tile-fallback {
  color: #f5efe6;
  background: linear-gradient(160deg, #cc7d7c 0%, #a85f5e 100%);
}

.social-strip-item:nth-child(3n + 3) .social-tile-fallback {
  color: #a85f5e;
  background: #ffc7c7;
}

.social-tile-badge {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  background: rgba(245, 239, 230, 0.92);
  color: #a85f5e;
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.social-tile-body {
  display: grid;
  gap: 0.3rem;
  padding: 1rem 1.15rem 1.15rem;
}

.social-tile-title {
  font-size: 1.05rem;
  line-height: 1.3;
}

.social-tile-caption {
  font-size: 0.9rem;
  opacity: 0.75;
  line-height: 1.45;
}

.social-tile-cta {
  margin-top: 0.35rem;
  font-size: 0.85rem;
  color: #a85f5e;
}

/* On phones the strip swipes sideways instead of stacking into a long column. */
@media (max-width: 700px) {
  .social-strip {
    display: flex;
    gap: 1rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    padding: 0.25rem 1.25rem 1rem;
    margin-inline: -1.25rem;
    scrollbar-width: none;
  }
  .social-strip::-webkit-scrollbar {
    display: none;
  }
  .social-strip-item {
    flex: 0 0 78%;
    scroll-snap-align: center;
  }
}

@media (min-width: 701px) and (max-width: 1100px) {
  .social-strip {
    gap: 1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .social-tile,
  .social-tile-media img {
    transition: none;
  }
  .social-tile:hover,
  .social-tile:focus-visible {
    transform: none;
  }
  .social-tile:hover .social-tile-media img {
    transform: none;
  }
}
`;function d({projectSlug:e}){let t=l.CR.posts.map(e=>"string"==typeof e?{url:e}:e).filter(t=>e?t.projectSlug===e:!1!==t.showOnHome).map(e=>({...e,href:function(e){try{let t=new URL(e),a=t.pathname.match(/^\/(p|reel|tv)\/([A-Za-z0-9_-]+)\/?$/);if("https:"!==t.protocol||!["instagram.com","www.instagram.com"].includes(t.hostname)||!a||a[2].startsWith("YOUR_"))return null;let i=new URL(`https://www.instagram.com/${a[1]}/${a[2]}/`);return/^\d+$/.test(t.searchParams.get("img_index")||"")&&i.searchParams.set("img_index",t.searchParams.get("img_index")),i.href}catch{return null}}(e.url),image:e.image})).filter(e=>e.href),a=e?"project-instagram-heading":"instagram-heading";return(0,i.jsxs)("section",{id:e?"project-instagram":"instagram",className:e?"case-extras":"section studio-social","aria-labelledby":a,children:[i.jsx("style",{dangerouslySetInnerHTML:{__html:c}}),(0,i.jsxs)("div",{className:e?"":"wrap",children:[(0,i.jsxs)("div",{className:"extras-heading",children:[(0,i.jsxs)("div",{children:[i.jsx("p",{className:"extras-eyebrow",children:"From the studio journal"}),i.jsx("h2",{id:a,children:e?"A little more of this story.":l.CR.heading}),i.jsx("p",{className:"extras-description",children:e?"Related posts, details, and moments from the process.":l.CR.sub})]}),(0,i.jsxs)("a",{className:"extras-text-link",href:l.lz.instagram,target:"_blank",rel:"noopener noreferrer",children:["Visit Instagram ",i.jsx("span",{"aria-hidden":"true",children:"↗"}),i.jsx("span",{className:"sr-only",children:" (opens in a new tab)"})]})]}),t.length>0?i.jsx("ul",{className:"social-strip",children:t.map((e,t)=>{let a=e.type?e.type:e.href.includes("/reel/")?"reel":e.href.includes("img_index=")?"carousel":"post",s=e.title||"A moment from the studio";return i.jsx("li",{className:"social-strip-item",children:(0,i.jsxs)("a",{className:"social-tile",href:e.href,target:"_blank",rel:"noopener noreferrer",children:[(0,i.jsxs)("span",{className:"social-tile-media",children:[e.image?i.jsx(r,{src:e.image,alt:e.alt||s,title:s}):(0,i.jsxs)("span",{className:"social-tile-fallback",children:[i.jsx("span",{className:"social-tile-fallback-title",children:s}),i.jsx("span",{className:"social-tile-fallback-label",children:"websitesbykhaula"})]}),"post"!==a&&(0,i.jsxs)("span",{className:"social-tile-badge",children:[i.jsx(n,{type:a}),o[a]]})]}),(0,i.jsxs)("span",{className:"social-tile-body",children:[i.jsx("span",{className:"social-tile-title",children:s}),e.caption&&i.jsx("span",{className:"social-tile-caption",children:e.caption}),(0,i.jsxs)("span",{className:"social-tile-cta",children:["View on Instagram ",i.jsx("span",{"aria-hidden":"true",children:"↗"})]})]}),i.jsx("span",{className:"sr-only",children:" (opens in a new tab)"})]})},e.id||e.href)})}):i.jsx("p",{className:"extras-empty",children:e?"More moments from this project will find their way here soon.":"Little moments, work in progress, and new ideas. Find the latest on Instagram."})]}),!e&&i.jsx(s.Z,{href:"/instagram",label:"Explore the studio journal"})]})}},2605:(e,t,a)=>{"use strict";a.d(t,{Z:()=>r});var i=a(2051),s=a(1342);function r({href:e,label:t}){return i.jsx("div",{className:"section-route-link wrap",children:i.jsx(s.Z,{href:e,children:t})})}},5827:(e,t,a)=>{"use strict";a.d(t,{Z:()=>n});var i=a(2051),s=a(2349),r=a(2091);let l=[{href:"/work",label:"See the work"},{href:"/packages",label:"Services & pricing"},{href:"/process",label:"How it works"},{href:"/about",label:"Meet Khaula"},{href:"/reviews",label:"Client experiences"},{href:"/faq",label:"Your questions"},{href:"/instagram",label:"Studio journal"}],o={"/packages":{question:"What can you help me with, and what will it cost?",title:"Not sure which starting point fits?",text:"Tell me about your business and what you need. We can work out the scope together."},"/process":{question:"What happens when we work together?",title:"Ready for the first little hello?",text:"You do not need a complete brief. We can begin with your idea and a conversation."},"/about":{question:"Who will I be working with?",title:"Does this feel like your kind of studio?",text:"Tell me a little about yourself and the website you have in mind."},"/reviews":{question:"What is it like to work with Khaula?",title:"Let's find out if we are a good fit.",text:"Share your idea and we will talk through the next step together."},"/faq":{question:"What do I need to know before I enquire?",title:"Still wondering about something?",text:"Add your question to your enquiry. I will read it myself and get back to you."},"/instagram":{question:"What is happening in the studio?",title:"Something here sparked an idea?",text:"Bring your inspiration and tell me what you would love to make."},"/before-after":{question:"What could a website change for my business?",title:"What would a little clarity look like for you?",text:"We can talk about where you are now and what your website needs to do."},"/enquire":{question:"How do we begin?"}};function n({title:e,intro:t,current:a,children:n}){let c=o[a];return(0,i.jsxs)("div",{className:"section-page",children:[i.jsx("div",{className:"section-page-content",children:n}),"/enquire"!==a&&i.jsx("div",{className:"wrap",children:i.jsx(r.Z,{title:c?.title,text:c?.text})}),(0,i.jsxs)("nav",{className:"section-page-nav wrap","aria-label":"Explore the studio",children:[i.jsx("p",{children:"/enquire"===a?"Want to get a feel for the studio first?":"Or explore a little more"}),i.jsx("div",{children:l.map(e=>(0,i.jsxs)(s.default,{href:e.href,"aria-current":e.href===a?"page":void 0,children:[e.label,i.jsx("span",{"aria-hidden":"true",children:"↗"})]},e.href))})]})]})}},4519:(e,t,a)=>{"use strict";a.r(t),a.d(t,{default:()=>s});var i=a(4564);let s=e=>[{type:"image/jpeg",sizes:"834x834",url:(0,i.fillMetadataSegment)(".",e.params,"icon.jpg")+"?80b40bb010240774"}]}};var t=require("../../webpack-runtime.js");t.C(e);var a=e=>t(t.s=e),i=t.X(0,[379,943,564,423,476],()=>a(4429));module.exports=i})();