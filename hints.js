var HINTS=[[".hero h1", "Move your mouse / tap the pet \u2014 it reacts"], ["#prices h2", "Tap a package price to book it"], ["#before-after h2", "Drag the slider to see the transformation"], [".card-sec h2", "Tap Cat / Dog / Bird / Rabbit, then Wash, Cut, Nails, Ears or Teeth"], ["#fresh h2", "Swipe / use arrows to see more pets"], [".stories h2", "Tap an avatar or arrow \u2014 stories also change automatically"], ["h2", "Tap a question to open the answer", "Frequently Asked Questions"], [".deck-title", "Swipe the cards \u00b7 tap a card to flip it \u00b7 Book comes pre-filled"], [".faq-sec h2", "Tap a question to open the answer"], [".book-hero h1", "Pick pet, package, calendar date & time \u2014 total updates instantly \u00b7 WhatsApp confirm, no OTP"]];

(function(){
 var s=document.createElement('style');
 s.textContent='.try-hint{box-sizing:border-box;width:100%;display:flex;justify-content:center;margin:14px auto 6px;padding:0 16px;position:relative;z-index:5}.try-hint span{box-sizing:border-box;background:#111827;color:#fff;border:1px solid rgba(255,255,255,.35);box-shadow:0 8px 24px rgba(0,0,0,.18);border-radius:999px;padding:8px 14px;font:600 12.5px/1.35 system-ui,sans-serif;text-align:center;max-width:min(100%,560px)}.try-hint b{color:#ffb25e;letter-spacing:.06em}';
 document.head.appendChild(s);
 function hint(el,text,before){
   if(!el||el.dataset.tryHint)return; el.dataset.tryHint=1;
   var d=document.createElement('div'); d.className='try-hint';
   d.innerHTML='<span><b>TRY&nbsp;›</b> '+text+'</span>';
   if(before) el.parentNode.insertBefore(d,el); else el.insertAdjacentElement('afterend',d);
 }
 function q(sel){return document.querySelector(sel)}
 function byText(sel,txt){return [...document.querySelectorAll(sel)].find(e=>e.textContent.includes(txt))}
 var H=HINTS;
 H.forEach(function(h){
   var el=h[2]?byText(h[0],h[2]):q(h[0]);
   hint(el,h[1],h[3]);
 });
})();
