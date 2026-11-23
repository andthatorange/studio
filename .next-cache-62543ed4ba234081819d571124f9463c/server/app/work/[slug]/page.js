(()=>{var e={};e.id=798,e.ids=[798],e.modules={2934:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external.js")},4580:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external.js")},5869:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external.js")},399:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},5315:e=>{"use strict";e.exports=require("path")},7360:e=>{"use strict";e.exports=require("url")},920:(e,t,r)=>{"use strict";r.r(t),r.d(t,{GlobalError:()=>n.a,__next_app__:()=>p,originalPathname:()=>u,pages:()=>d,routeModule:()=>h,tree:()=>c}),r(7555),r(6531),r(996);var s=r(170),i=r(5002),a=r(3876),n=r.n(a),l=r(6299),o={};for(let e in l)0>["default","tree","pages","GlobalError","originalPathname","__next_app__","routeModule"].indexOf(e)&&(o[e]=()=>l[e]);r.d(t,o);let c=["",{children:["work",{children:["[slug]",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(r.bind(r,7555)),"C:\\Users\\hp\\Downloads\\studio\\studio\\frontend\\app\\work\\[slug]\\page.jsx"]}]},{}]},{metadata:{icon:[async e=>(await Promise.resolve().then(r.bind(r,4519))).default(e)],apple:[],openGraph:[],twitter:[],manifest:void 0}}]},{layout:[()=>Promise.resolve().then(r.bind(r,6531)),"C:\\Users\\hp\\Downloads\\studio\\studio\\frontend\\app\\layout.jsx"],"not-found":[()=>Promise.resolve().then(r.t.bind(r,996,23)),"next/dist/client/components/not-found-error"],metadata:{icon:[async e=>(await Promise.resolve().then(r.bind(r,4519))).default(e)],apple:[],openGraph:[],twitter:[],manifest:void 0}}],d=["C:\\Users\\hp\\Downloads\\studio\\studio\\frontend\\app\\work\\[slug]\\page.jsx"],u="/work/[slug]/page",p={require:r,loadChunk:()=>Promise.resolve()},h=new s.AppPageRouteModule({definition:{kind:i.x.APP_PAGE,page:"/work/[slug]/page",pathname:"/work/[slug]",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:c}})},1617:(e,t,r)=>{Promise.resolve().then(r.bind(r,9989)),Promise.resolve().then(r.bind(r,3994)),Promise.resolve().then(r.t.bind(r,4080,23))},9989:(e,t,r)=>{"use strict";r.d(t,{default:()=>o});var s=r(7247),i=r(230),a=r(9906),n=r(8964);function l({review:e,number:t,total:r,decorative:i=!1}){return(0,s.jsxs)("div",{className:"review-leaf-content",children:[(0,s.jsxs)("div",{className:"review-leaf-header",children:[(0,s.jsxs)("span",{children:["A note from ",e.name]}),s.jsx("span",{"aria-hidden":"true",children:"✳"})]}),(0,s.jsxs)("figure",{className:"review-book-quote",children:[s.jsx("span",{className:"review-book-quote-mark","aria-hidden":"true",children:"“"}),s.jsx("blockquote",{children:e.quote}),(0,s.jsxs)("figcaption",{children:[e.avatar&&s.jsx("img",{src:e.avatar,alt:"",width:"44",height:"44",loading:"lazy"}),(0,s.jsxs)("div",{children:[s.jsx("p",{children:e.name}),e.role&&s.jsx("span",{children:e.role})]})]})]}),(0,s.jsxs)("div",{className:"review-leaf-footer",children:[e.project&&!i?(0,s.jsxs)(a.default,{href:`/work/${e.project.slug}`,children:["Explore ",e.project.title," ↗"]}):s.jsx("span",{children:e.project?.title||"From the studio"}),(0,s.jsxs)("span",{children:[String(t).padStart(2,"0")," / ",String(r).padStart(2,"0")]})]})]})}function o({items:e}){let[t,r]=(0,n.useState)(0),[a,o]=(0,n.useState)(null),c=(0,n.useRef)(null),d=(0,n.useRef)(0),u=(0,n.useRef)(!1),p=(0,n.useRef)(null),h=(0,n.useRef)(0),m=(0,n.useRef)(null),f=(0,n.useCallback)(t=>{let s=Math.max(0,Math.min(e.length-1,t));if(u.current||s===d.current)return;let i=d.current;if(h.current=performance.now()+1e3,window.matchMedia("(prefers-reduced-motion: reduce)").matches){d.current=s,r(s);return}u.current=!0,o({from:i,to:s,direction:s>i?"forward":"back"}),p.current=window.setTimeout(()=>{d.current=s,r(s),o(null),u.current=!1},700)},[e.length]);if(!e.length)return null;let x=Math.min(t,e.length-1),g=a?"forward"===a.direction?a.to:a.from:x,j=a?"forward"===a.direction?a.from:a.to:0,b=x===e.length-1;return(0,s.jsxs)("div",{className:"review-book-reader",children:[(0,s.jsxs)("div",{className:"review-book",role:"group","aria-label":"Client review book",children:[(0,s.jsxs)("div",{className:"review-book-inside-cover",children:[s.jsx("p",{className:"review-book-edition",children:"The studio guestbook"}),s.jsx("svg",{className:"review-book-heart",viewBox:"0 0 100 90",fill:"none","aria-hidden":"true",children:s.jsx("path",{d:"M50 79C39 68 7 48 9 26 11 3 39 1 50 23 65 0 94 9 92 31 90 51 62 70 50 79Z",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round"})}),(0,s.jsxs)("p",{className:"review-book-cover-title",children:["Good things",s.jsx("br",{}),"are made",s.jsx("br",{}),s.jsx("em",{children:"together."})]}),(0,s.jsxs)("p",{className:"review-book-cover-note",children:["A few kind words from",s.jsx("br",{}),"the people behind the projects."]}),s.jsx("nav",{className:"review-book-index","aria-label":"Choose a client review",children:e.map((e,t)=>(0,s.jsxs)(i.Z,{effectOnly:!0,type:"button","aria-current":t===x?"page":void 0,disabled:!!a,onClick:()=>f(t),children:[s.jsx("span",{children:String(t+1).padStart(2,"0")}),e.name]},e.id||t))})]}),(0,s.jsxs)("div",{ref:c,className:"review-book-stage",tabIndex:0,role:"group","aria-label":"Review page. Click to turn, scroll over the page, or use left and right arrow keys.",onKeyDown:e=>{("ArrowRight"===e.key||"ArrowLeft"===e.key)&&(e.preventDefault(),f(d.current+("ArrowRight"===e.key?1:-1)))},onClick:e=>{if(e.target.closest("a, button")||window.getSelection()?.toString())return;let t=e.currentTarget.getBoundingClientRect(),r=e.clientX-t.left<.22*t.width;f(d.current+(r||b?-1:1))},onTouchStart:e=>{1===e.touches.length&&(m.current={x:e.touches[0].clientX,y:e.touches[0].clientY})},onTouchEnd:e=>{if(!m.current)return;let t=e.changedTouches[0].clientX-m.current.x,r=e.changedTouches[0].clientY-m.current.y;m.current=null,Math.abs(t)>45&&Math.abs(t)>Math.abs(r)&&f(d.current+(t<0?1:-1))},children:[s.jsx("div",{className:"review-book-page","aria-hidden":!!a,children:s.jsx(l,{review:e[g],number:g+1,total:e.length})}),a&&s.jsx("div",{className:`review-book-turn review-book-turn--${a.direction}`,"aria-hidden":"true",children:s.jsx(l,{review:e[j],number:j+1,total:e.length,decorative:!0})})]})]}),(0,s.jsxs)("div",{className:"review-book-controls",children:[(0,s.jsxs)(i.Z,{effectOnly:!0,type:"button",disabled:0===x||!!a,onClick:()=>f(d.current-1),"aria-label":"Previous client review",children:["← ",s.jsx("span",{children:"Previous"})]}),(0,s.jsxs)("p",{"aria-live":"polite","aria-atomic":"true",children:[e[x].name," \xb7 ",x+1," of ",e.length]}),(0,s.jsxs)(i.Z,{effectOnly:!0,type:"button",disabled:b||!!a,onClick:()=>f(d.current+1),"aria-label":"Next client review",children:[s.jsx("span",{children:"Next"})," →"]})]}),e.length>1&&s.jsx("p",{className:"review-book-help",children:"Click a page or scroll over the book to turn it. On your phone, swipe."})]})}},3994:(e,t,r)=>{"use strict";r.d(t,{default:()=>a});var s=r(7247),i=r(8964);function a({src:e,alt:t,title:r}){let[a,n]=(0,i.useState)(!1);return a?(0,s.jsxs)("span",{className:"social-tile-fallback",children:[s.jsx("span",{className:"social-tile-fallback-title",children:r}),s.jsx("span",{className:"social-tile-fallback-label",children:"Open on Instagram ↗"})]}):s.jsx("img",{src:e,alt:t,className:"social-post-cover",loading:"lazy",decoding:"async",onError:()=>n(!0)})}},7555:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>m,generateMetadata:()=>h,generateStaticParams:()=>p});var s=r(2051),i=r(2091),a=r(8491),n=r(1342),l=r(3857);function o({images:e=[],title:t}){let r=e.filter(e=>e.src);return(0,s.jsxs)("section",{className:"case-extras","aria-labelledby":"project-gallery-heading",children:[s.jsx("div",{className:"extras-heading",children:(0,s.jsxs)("div",{children:[s.jsx("p",{className:"extras-eyebrow",children:"The bits between the beginning and the launch"}),s.jsx("h2",{id:"project-gallery-heading",children:"Behind the scenes."}),(0,s.jsxs)("p",{className:"extras-description",children:["Moodboards, conversations, and the little details that shaped ",t,"."]})]})}),r.length>0?s.jsx("div",{className:"project-process-gallery",children:r.map((e,r)=>(0,s.jsxs)("figure",{children:[s.jsx("a",{href:e.src,target:"_blank",rel:"noopener noreferrer","aria-label":`Open ${e.alt||e.caption||`${t} process image ${r+1}`} in a new tab`,children:s.jsx("img",{src:e.src,alt:e.alt||e.caption||`${t} process image ${r+1}`,loading:"lazy",decoding:"async"})}),(e.label||e.caption)&&(0,s.jsxs)("figcaption",{children:[e.label&&s.jsx("span",{children:e.label}),e.caption&&s.jsx("p",{children:e.caption})]})]},e.id||`${e.src}-${r}`))}):s.jsx("p",{className:"extras-empty",children:"A closer look at the creative process is coming soon."})]})}var c=r(2349),d=r(1083),u=r(2423);function p(){return u.q.map(e=>({slug:e.slug}))}function h({params:e}){let t=u.q.find(t=>t.slug===e.slug);return{title:t?t.title:"Work"}}function m({params:e}){let t=u.q.find(t=>t.slug===e.slug);t||(0,d.notFound)();let r=u.q[(u.q.indexOf(t)+1)%u.q.length];return s.jsx("article",{className:"case-study section",children:(0,s.jsxs)("div",{className:"wrap max-w-4xl",children:[s.jsx(c.default,{href:"/work",className:"text-sm text-muted",children:"Back to all projects"}),s.jsx("h1",{className:"mt-4 text-4xl md:text-6xl",children:t.title}),s.jsx("p",{className:"mt-3 text-lg text-muted",children:t.tagline}),s.jsx("p",{className:"mt-2 text-sm text-muted",children:[t.year,...t.services].filter(Boolean).join(", ")}),s.jsx("div",{className:"mt-10 w-3/4 bg-surface",children:t.video?s.jsx("video",{src:t.video,poster:t.image||void 0,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,preload:"auto","aria-label":`${t.title} preview`,className:"mt-10 w-full bg-surface"}):t.image?s.jsx("img",{src:t.image,alt:`${t.title} website cover`,className:"w-full"}):null}),[["The brief",t.brief],["The approach",t.approach],["The outcome",t.outcome]].filter(([,e])=>e).map(([e,t])=>(0,s.jsxs)("section",{className:"mt-12",children:[s.jsx("h2",{className:"text-2xl",children:e}),s.jsx("p",{className:"mt-3 max-w-2xl text-muted",children:t})]},e)),s.jsx(o,{images:t.gallery,title:t.title}),s.jsx(a.Z,{projectSlug:t.slug}),s.jsx(l.Z,{projectSlug:t.slug}),t.quote&&s.jsx("blockquote",{className:"mt-12 border-l-2 border-ink pl-5 text-xl",children:t.quote}),t.liveUrl&&s.jsx(n.Z,{href:t.liveUrl,className:"mt-10",children:"Visit the live site"}),s.jsx(i.Z,{}),s.jsx("div",{className:"mt-16 border-t border-line pt-6",children:(0,s.jsxs)(c.default,{href:`/work/${r.slug}`,children:["Next: ",r.title]})})]})})}},2091:(e,t,r)=>{"use strict";r.d(t,{Z:()=>a});var s=r(2051),i=r(1342);function a({title:e="Could we make something like this for you?",text:t="Tell me about your idea, even if it is still taking shape."}){return(0,s.jsxs)("aside",{className:"booking-prompt","aria-label":"Start your project",children:[(0,s.jsxs)("div",{children:[s.jsx("h2",{children:e}),s.jsx("p",{children:t})]}),s.jsx(i.Z,{href:"/enquire",variant:"primary",children:"Start your project"})]})}},8491:(e,t,r)=>{"use strict";r.d(t,{Z:()=>d});var s=r(2051),i=r(2605);let a=(0,r(5347).createProxy)(String.raw`C:\Users\hp\Downloads\studio\studio\frontend\components\SocialPostImage.jsx#default`);var n=r(2423);let l={reel:"Reel",carousel:"Carousel",post:"Post"};function o({type:e}){return"reel"===e?s.jsx("svg",{viewBox:"0 0 24 24",width:"12",height:"12","aria-hidden":"true",focusable:"false",children:s.jsx("path",{d:"M8 5v14l11-7z",fill:"currentColor"})}):"carousel"===e?(0,s.jsxs)("svg",{viewBox:"0 0 24 24",width:"12",height:"12","aria-hidden":"true",focusable:"false",children:[s.jsx("rect",{x:"7",y:"7",width:"13",height:"13",rx:"2.5",fill:"none",stroke:"currentColor",strokeWidth:"2"}),s.jsx("path",{d:"M4 16V6a2 2 0 0 1 2-2h10",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}):null}let c=`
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
`;function d({projectSlug:e}){let t=n.CR.posts.map(e=>"string"==typeof e?{url:e}:e).filter(t=>e?t.projectSlug===e:!1!==t.showOnHome).map(e=>({...e,href:function(e){try{let t=new URL(e),r=t.pathname.match(/^\/(p|reel|tv)\/([A-Za-z0-9_-]+)\/?$/);if("https:"!==t.protocol||!["instagram.com","www.instagram.com"].includes(t.hostname)||!r||r[2].startsWith("YOUR_"))return null;let s=new URL(`https://www.instagram.com/${r[1]}/${r[2]}/`);return/^\d+$/.test(t.searchParams.get("img_index")||"")&&s.searchParams.set("img_index",t.searchParams.get("img_index")),s.href}catch{return null}}(e.url),image:e.image})).filter(e=>e.href),r=e?"project-instagram-heading":"instagram-heading";return(0,s.jsxs)("section",{id:e?"project-instagram":"instagram",className:e?"case-extras":"section studio-social","aria-labelledby":r,children:[s.jsx("style",{dangerouslySetInnerHTML:{__html:c}}),(0,s.jsxs)("div",{className:e?"":"wrap",children:[(0,s.jsxs)("div",{className:"extras-heading",children:[(0,s.jsxs)("div",{children:[s.jsx("p",{className:"extras-eyebrow",children:"From the studio journal"}),s.jsx("h2",{id:r,children:e?"A little more of this story.":n.CR.heading}),s.jsx("p",{className:"extras-description",children:e?"Related posts, details, and moments from the process.":n.CR.sub})]}),(0,s.jsxs)("a",{className:"extras-text-link",href:n.lz.instagram,target:"_blank",rel:"noopener noreferrer",children:["Visit Instagram ",s.jsx("span",{"aria-hidden":"true",children:"↗"}),s.jsx("span",{className:"sr-only",children:" (opens in a new tab)"})]})]}),t.length>0?s.jsx("ul",{className:"social-strip",children:t.map((e,t)=>{let r=e.type?e.type:e.href.includes("/reel/")?"reel":e.href.includes("img_index=")?"carousel":"post",i=e.title||"A moment from the studio";return s.jsx("li",{className:"social-strip-item",children:(0,s.jsxs)("a",{className:"social-tile",href:e.href,target:"_blank",rel:"noopener noreferrer",children:[(0,s.jsxs)("span",{className:"social-tile-media",children:[e.image?s.jsx(a,{src:e.image,alt:e.alt||i,title:i}):(0,s.jsxs)("span",{className:"social-tile-fallback",children:[s.jsx("span",{className:"social-tile-fallback-title",children:i}),s.jsx("span",{className:"social-tile-fallback-label",children:"websitesbykhaula"})]}),"post"!==r&&(0,s.jsxs)("span",{className:"social-tile-badge",children:[s.jsx(o,{type:r}),l[r]]})]}),(0,s.jsxs)("span",{className:"social-tile-body",children:[s.jsx("span",{className:"social-tile-title",children:i}),e.caption&&s.jsx("span",{className:"social-tile-caption",children:e.caption}),(0,s.jsxs)("span",{className:"social-tile-cta",children:["View on Instagram ",s.jsx("span",{"aria-hidden":"true",children:"↗"})]})]}),s.jsx("span",{className:"sr-only",children:" (opens in a new tab)"})]})},e.id||e.href)})}):s.jsx("p",{className:"extras-empty",children:e?"More moments from this project will find their way here soon.":"Little moments, work in progress, and new ideas. Find the latest on Instagram."})]}),!e&&s.jsx(i.Z,{href:"/instagram",label:"Explore the studio journal"})]})}},3857:(e,t,r)=>{"use strict";r.d(t,{Z:()=>o});var s=r(2051),i=r(2349),a=r(2605);let n=(0,r(5347).createProxy)(String.raw`C:\Users\hp\Downloads\studio\studio\frontend\components\ReviewBook.jsx#default`);var l=r(2423);function o({projectSlug:e}){let t=l.A9.items.filter(t=>t.quote?.trim()&&t.name?.trim()&&(e?t.projectSlug===e:!1!==t.showOnHome)).map(e=>{let t=l.q.find(t=>t.slug===e.projectSlug);return{...e,project:t?{slug:t.slug,title:t.title}:null}}),r=e?"project-reviews-heading":"reviews-heading";return(0,s.jsxs)("section",{id:e?"project-reviews":"reviews",className:e?"case-extras review-book-section":"section studio-reviews review-book-section","aria-labelledby":r,children:[(0,s.jsxs)("div",{className:e?"":"wrap",children:[s.jsx("div",{className:"extras-heading",children:(0,s.jsxs)("div",{children:[s.jsx("p",{className:"extras-eyebrow",children:"From the people behind the projects"}),s.jsx("h2",{id:r,children:e?"A word from the client.":l.A9.heading}),s.jsx("p",{className:"extras-description",children:e?"Their experience, in their own words.":l.A9.sub})]})}),t.length?s.jsx(n,{items:t}):(0,s.jsxs)("p",{className:"extras-empty",children:["Client stories are on their way. In the meantime, ",s.jsx(i.default,{href:"/work",children:"explore the work"}),"."]})]}),!e&&s.jsx(a.Z,{href:"/enquire",label:"Tell me about your project"})]})}},2605:(e,t,r)=>{"use strict";r.d(t,{Z:()=>a});var s=r(2051),i=r(1342);function a({href:e,label:t}){return s.jsx("div",{className:"section-route-link wrap",children:s.jsx(i.Z,{href:e,children:t})})}},1083:(e,t,r)=>{"use strict";Object.defineProperty(t,"__esModule",{value:!0}),function(e,t){for(var r in t)Object.defineProperty(e,r,{enumerable:!0,get:t[r]})}(t,{ReadonlyURLSearchParams:function(){return n},RedirectType:function(){return s.RedirectType},notFound:function(){return i.notFound},permanentRedirect:function(){return s.permanentRedirect},redirect:function(){return s.redirect}});let s=r(1192),i=r(6868);class a extends Error{constructor(){super("Method unavailable on `ReadonlyURLSearchParams`. Read more: https://nextjs.org/docs/app/api-reference/functions/use-search-params#updating-searchparams")}}class n extends URLSearchParams{append(){throw new a}delete(){throw new a}set(){throw new a}sort(){throw new a}}("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),e.exports=t.default)},6868:(e,t)=>{"use strict";Object.defineProperty(t,"__esModule",{value:!0}),function(e,t){for(var r in t)Object.defineProperty(e,r,{enumerable:!0,get:t[r]})}(t,{isNotFoundError:function(){return i},notFound:function(){return s}});let r="NEXT_NOT_FOUND";function s(){let e=Error(r);throw e.digest=r,e}function i(e){return"object"==typeof e&&null!==e&&"digest"in e&&e.digest===r}("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),e.exports=t.default)},3701:(e,t)=>{"use strict";var r;Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"RedirectStatusCode",{enumerable:!0,get:function(){return r}}),function(e){e[e.SeeOther=303]="SeeOther",e[e.TemporaryRedirect=307]="TemporaryRedirect",e[e.PermanentRedirect=308]="PermanentRedirect"}(r||(r={})),("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),e.exports=t.default)},1192:(e,t,r)=>{"use strict";var s;Object.defineProperty(t,"__esModule",{value:!0}),function(e,t){for(var r in t)Object.defineProperty(e,r,{enumerable:!0,get:t[r]})}(t,{RedirectType:function(){return s},getRedirectError:function(){return o},getRedirectStatusCodeFromError:function(){return m},getRedirectTypeFromError:function(){return h},getURLFromRedirectError:function(){return p},isRedirectError:function(){return u},permanentRedirect:function(){return d},redirect:function(){return c}});let i=r(4580),a=r(2934),n=r(3701),l="NEXT_REDIRECT";function o(e,t,r){void 0===r&&(r=n.RedirectStatusCode.TemporaryRedirect);let s=Error(l);s.digest=l+";"+t+";"+e+";"+r+";";let a=i.requestAsyncStorage.getStore();return a&&(s.mutableCookies=a.mutableCookies),s}function c(e,t){void 0===t&&(t="replace");let r=a.actionAsyncStorage.getStore();throw o(e,t,(null==r?void 0:r.isAction)?n.RedirectStatusCode.SeeOther:n.RedirectStatusCode.TemporaryRedirect)}function d(e,t){void 0===t&&(t="replace");let r=a.actionAsyncStorage.getStore();throw o(e,t,(null==r?void 0:r.isAction)?n.RedirectStatusCode.SeeOther:n.RedirectStatusCode.PermanentRedirect)}function u(e){if("object"!=typeof e||null===e||!("digest"in e)||"string"!=typeof e.digest)return!1;let[t,r,s,i]=e.digest.split(";",4),a=Number(i);return t===l&&("replace"===r||"push"===r)&&"string"==typeof s&&!isNaN(a)&&a in n.RedirectStatusCode}function p(e){return u(e)?e.digest.split(";",3)[2]:null}function h(e){if(!u(e))throw Error("Not a redirect error");return e.digest.split(";",2)[1]}function m(e){if(!u(e))throw Error("Not a redirect error");return Number(e.digest.split(";",4)[3])}(function(e){e.push="push",e.replace="replace"})(s||(s={})),("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),e.exports=t.default)},4519:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>i});var s=r(4564);let i=e=>[{type:"image/jpeg",sizes:"834x834",url:(0,s.fillMetadataSegment)(".",e.params,"icon.jpg")+"?80b40bb010240774"}]}};var t=require("../../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),s=t.X(0,[379,943,564,423,476],()=>r(920));module.exports=s})();