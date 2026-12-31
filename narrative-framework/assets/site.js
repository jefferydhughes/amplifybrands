const FORM_ENDPOINT="https://api.web3forms.com/submit",FORM_KEY="",PREVIEW=false;
function wire(root){
  const menu=root.querySelector('.menu'),nav=root.querySelector('nav');
  if(menu)menu.addEventListener('click',()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o);menu.textContent=o?'CLOSE −':'MENU +'});
  root.querySelectorAll('.drop>button').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-expanded',b.parentNode.classList.toggle('open'))));
  root.querySelectorAll('form[data-form]').forEach(f=>f.addEventListener('submit',async e=>{
    e.preventDefault();const s=f.querySelector('.form-status'),v=f.elements;
    if(!v.name.value.trim()||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email.value)){s.textContent='Please add your name and a valid work email.';return}
    if(!FORM_KEY){if(PREVIEW){s.textContent='This is a preview, so nothing was sent.';return}
      const skip=['botcheck'],body=[...f.elements].filter(x=>x.name&&!skip.includes(x.name)&&x.value).map(x=>x.name[0].toUpperCase()+x.name.slice(1)+': '+(x.tagName==='SELECT'?x.selectedOptions[0].textContent:x.value)).join('\n');
      location.href='mailto:hello@thenarrativeframework.com?subject='+encodeURIComponent(({project:'New project request',franchise:'Franchisor audit request',audit:'Free audit request'})[f.dataset.form]+': '+v.name.value.trim())+'&body='+encodeURIComponent(body);
      s.textContent='Your email app should open with your answers filled in. Press send there to finish. If nothing opened, write to hello@thenarrativeframework.com.';return}
    try{const b=f.querySelector('button[type=submit]');b.disabled=true;s.textContent='Sending…';try{const d=Object.fromEntries(new FormData(f));d.access_key=FORM_KEY;d.from_name='Narrative Framework website';d.replyto=d.email;d.subject=({project:'New project request',franchise:'New franchisor audit request',audit:'New free audit request'})[f.dataset.form]+': '+v.name.value.trim();d.page=location.pathname;const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)}),j=await r.json();if(!r.ok||String(j.success)!=='true')throw 0}finally{b.disabled=false}f.reset();s.textContent=f.dataset.form==='project'?'Thanks. You’ll hear from me within two business days.':'Got it. Your three fixes will arrive by email within five business days.'}
    catch{s.textContent='Something went wrong. Email hello@thenarrativeframework.com and we will sort it.'}
  }));
}
wire(document);
// old links to sections of the franchisor page
if(location.pathname==='/'&&['#system','#get','#who','#about','#pricing','#questions','#audit'].includes(location.hash))location.replace('/franchisors'+location.hash);
