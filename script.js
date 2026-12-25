'use strict';
const $ = id => document.getElementById(id);
const decode = s => Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')), c=>c.charCodeAt(0));
let gift, pdfURL;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
for(let i=0;i<40;i++){const f=document.createElement('i');f.className='flake';f.style.cssText=`--x:${Math.random()*100}%;--size:${1+Math.random()*3}px;--opacity:${.12+Math.random()*.45};--duration:${8+Math.random()*18}s;--delay:-${Math.random()*25}s`;$('welcome').parentElement.previousElementSibling.append(f);}
async function load(){
  const params=new URLSearchParams(location.hash.slice(1));
  const id=params.get('gift'), secret=params.get('key');
  if(!/^[ab]$/.test(id||'') || !/^[A-Za-z0-9_-]{43}$/.test(secret||'')){
    $('status').textContent='This surprise needs its personal gift link. Please use the complete link Marjorie sent you.';
    return;
  }
  try{
    if(!crypto.subtle)throw new Error('HTTPS required');
    const response=await fetch('gifts/'+id+'.bin',{cache:'no-store'});
    if(!response.ok)throw new Error('Missing gift');
    const bytes=new Uint8Array(await response.arrayBuffer());
    const key=await crypto.subtle.importKey('raw',decode(secret),{name:'AES-GCM'},false,['decrypt']);
    const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},key,bytes.slice(12));
    gift=JSON.parse(new TextDecoder().decode(plain));
    $('recipient').textContent='For '+gift.names;
    $('names').textContent=gift.names;
    $('message').textContent=gift.message;
    $('title').textContent=gift.title;
    $('venue').textContent=gift.venue;
    $('expiry').textContent=gift.expiry;
    $('photo').src='data:image/jpeg;base64,'+gift.image;
    $('photo').alt=gift.photoAlt;
    for(const item of gift.inclusions){const li=document.createElement('li');li.textContent=item;$('inclusions').append(li);}
    pdfURL=URL.createObjectURL(new Blob([decode(gift.pdf)],{type:'application/pdf'}));
    $('voucher').href=pdfURL;$('download').href=pdfURL;$('download').download=gift.filename;
    $('status').textContent='Tap the gift to reveal your surprise.';
    $('unwrap').disabled=false;$('open').disabled=false;
  }catch(err){$('status').textContent='We couldn’t unlock this gift. Check that you opened the full private link and are using HTTPS.';}
}
let animating=false;
function confetti(){if(reduced)return;for(let i=0;i<46;i++){const s=document.createElement('span');s.className='spark';let a=Math.random()*Math.PI*2,r=75+Math.random()*230;s.style.cssText=`--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r+45}px;--r:${Math.random()*720}deg;--c:${['#eac277','#a8404d','#f8eaca','#7ea68b'][i%4]}`;document.body.append(s);setTimeout(()=>s.remove(),1100);}}
function unwrap(){if(!gift||animating)return;animating=true;$('unwrap').classList.add('opening');$('unwrap').disabled=true;$('open').disabled=true;confetti();setTimeout(()=>{$('welcome').hidden=true;$('reveal').hidden=false;$('names').setAttribute('tabindex','-1');$('names').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});animating=false;},reduced?0:720);}
$('unwrap').addEventListener('click',unwrap);$('open').addEventListener('click',unwrap);
$('rewrap').addEventListener('click',()=>{$('reveal').hidden=true;$('welcome').hidden=false;$('unwrap').classList.remove('opening');$('unwrap').disabled=false;$('open').disabled=false;$('open').focus({preventScroll:true});window.scrollTo(0,0);});
load();
