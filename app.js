const byId = id => document.getElementById(id);
const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const maps = query => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
const link = (href, label) => '<a class="text-link" target="_blank" rel="noopener noreferrer" href="' + safe(href) + '">' + safe(label) + '</a>';
const findDay = key => days.find(day => day.d === Number(key));
const hashDay = () => findDay(location.hash.match(/^#day-(\d+)$/)?.[1]);
let active = hashDay() || days[1];
const checksKey = 'japan-trip-27-checklist-v2';

function readLocal(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function writeLocal(key,value) {
  try { localStorage.setItem(key,JSON.stringify(value)); return true; } catch { return false; }
}
function image(key, eager = false) {
  const meta = photos[key];
  if (!meta) return '<div class="image-placeholder">ยังไม่มีภาพที่ยืนยันสิทธิ์</div>';
  const alt = key === 'winter' ? 'ภูเขาฟูจิและทะเลสาบคาวากุจิโกะในฤดูหนาว' : key === 'hoto' ? 'ตัวอย่างโฮโต อาหารเส้นของยามานาชิ' : (points[key]?.[0] || 'ภาพสถานที่');
  return '<img src="./photos/' + key + '.webp" alt="' + safe(alt) + '"' + (eager ? '' : ' loading="lazy"') + ' decoding="async">';
}
function figure(key, eager=false, cls='') {
  const meta = photos[key];
  return '<figure class="' + cls + '">' + image(key,eager) + (meta ? '<a class="photo-credit" href="' +
    safe(meta[2]) + '" target="_blank" rel="noopener">' + (key==='hoto'?'ภาพตัวอย่างอาหาร · เครดิต':'เครดิตภาพ') + '</a>' : '') + '</figure>';
}
if (photos.winter) byId('hero-photo').innerHTML = image('winter',true);
byId('day-picker').innerHTML = days.map(day=>'<button type="button" class="day-card" data-date="' + day.d +
  '" aria-pressed="false"><span class="date-weekday">' + safe(day.weekday) + '</span><strong>' + day.d + ' ม.ค.</strong><small>' + safe(day.name) + '</small></button>').join('');
byId('day-picker').addEventListener('click',event=>{
  const day = findDay(event.target.closest('[data-date]')?.dataset.date);
  if (!day) return;
  active = day;
  history.replaceState(null,'','#day-' + day.d);
  renderDay();
});
window.addEventListener('hashchange',()=>{const day=hashDay();if(day && day!==active){active=day;renderDay();}});

function eventRows(day, print = false) {
  const used = new Set();
  return day.events.map(([time,title,place,description,other])=>{
    const locations = [place,...(other ?? [])].filter(Boolean);
    const images = locations.filter(key => {
      if (used.has(key)) return false;
      used.add(key);
      return true;
    });
    return '<li><time>' + safe(time) + '</time><div class="story"><strong>' + safe(title) + '</strong>' +
      (description ? '<p class="muted">' + safe(description) + '</p>' : '') + (print ? '' :
      locations.map(key=>link(maps(points[key][1]),'Google Maps · ' + points[key][0])).join('') +
      (images.length ? '<details class="event-gallery"><summary>ดูภาพสถานที่</summary><div class="event-photos">' + images.map(key=>figure(key)).join('') + '</div></details>' : '')) + '</div></li>';
  }).join('');
}

function direction(from,to,mode) {
  if (mode === 'flight' || mode === 'unknown' || mode === 'gondola') return maps(points[to][1]);
  const params = new URLSearchParams({api:'1',origin:points[from][1],destination:points[to][1],
    travelmode: mode === 'walk' ? 'walking' : mode === 'taxi' ? 'driving' : 'transit'});
  return 'https://www.google.com/maps/dir/?' + params.toString();
}
function routeCard(day) {
  const rows = day.routes.map(([key,mode,distance,duration,note],index)=>{
    const prev = day.routes[index-1]?.[0];
    const [modeName,color] = modes[mode] || modes.unknown;
    return (index ? '<li class="route-leg" style="--mode:' + color + '">' + safe(modeName) +
      ' · ' + safe(distance || 'ระยะ TBD') + ' · ' + safe(duration || 'เวลา TBD') +
      (note ? '<div>' + safe(note) + '</div>' : '') + link(direction(prev,key,mode), mode==='flight' || mode==='unknown' ? 'พิกัดปลายทาง' : 'นำทาง') + '</li>' : '') +
      '<li class="route-vertex"><span class="route-index">' + (index+1) + '</span><button type="button" data-route="' + index +
      '" aria-pressed="false">' + safe(points[key][0]) + '</button></li>';
  }).join('');
  const keys = new Set(day.routes.map(item=>item[1]).concat((day.local ?? []).map(item=>item[1])).filter(Boolean));
  return '<section class="sheet route-sheet" id="day-route"><h3>เส้นทางวันนี้</h3><p class="muted">แสดงลำดับจุดแวะตาม Master Plan ระยะและเวลาเป็นค่าประมาณ แผนผังไม่มีมาตราส่วน</p><div class="route-legend">' +
    [...keys].map(key=>'<span style="--mode:' + modes[key][1] +'">' + modes[key][0] + '</span>').join('') +
    '</div><div class="route-visual"><ol class="route-stops">' + rows + '</ol>' +
    (day.local ?? []).map(([title,mode,key])=>'<div class="route-leg" style="--mode:' + modes[mode][1] +'">' + safe(title) +
      ' · ระยะ TBD · เวลา TBD ' + link(maps(points[key][1]),'Google Maps') + '</div>').join('') +
    '</div><div id="route-detail" class="route-detail" aria-live="polite"></div></section>';
}
function selectRoute(index) {
  const row = active.routes[index];
  if (!row) return;
  for (const button of document.querySelectorAll('[data-route]')) button.setAttribute('aria-pressed',Number(button.dataset.route)===index);
  const [key] = row;
  byId('route-detail').innerHTML = figure(key) + '<strong>จุดที่ ' + (index+1) + ' · ' + safe(points[key][0]) +
    '</strong>' + link(maps(points[key][1]),'เปิด Google Maps');
}

function renderDay() {
  for (const button of byId('day-picker').querySelectorAll('button')) button.setAttribute('aria-pressed',Number(button.dataset.date)===active.d);
  const state = active.d === 12 ? 'ตามตั๋วเดิม' : 'ผู้จัดยืนยันโปรแกรมแล้ว';
  byId('day-panel').innerHTML = '<div class="day-header"><div class="day-head-copy"><p class="eyebrow">' + active.tag +
    '</p><h3>' + active.title + '</h3><p>' + active.intro + '</p><p><strong>ที่พัก</strong> ' + active.stay +
    '</p><span class="state">' + state + '</span></div>' + figure(active.cover,true,'day-media') +
    '</div><div class="day-content"><section class="sheet timeline-sheet"><div class="day-subhead"><h3>ไทม์ไลน์ · ' + active.d +
    ' ม.ค.</h3><a class="text-link" href="#day-route">ดูเส้นทาง</a></div><ol class="timeline">' + eventRows(active) + '</ol></section><div class="aside">' + routeCard(active) + '</div></div>';
  selectRoute(0);
}
byId('day-panel').addEventListener('click',event=>{
  const button=event.target.closest('[data-route]');
  if (button) selectRoute(Number(button.dataset.route));
});

byId('backups').innerHTML=backups.map(([key,description])=>'<article class="sheet">'+figure(key)+'<h3>' +
  (key==='teamlab'?'teamLab · รอเลือกสาขา':safe(points[key][0])) + '</h3><p>' + safe(description) +
  '</p>' + (key==='teamlab'?link(maps('teamLab Tokyo'),'ค้นหา teamLab ใน Tokyo'):link(maps(points[key][1]),'Google Maps')) + '</article>').join('');
const checklist = readLocal(checksKey,{'0-1':true});
const editsKey = 'japan-trip-27-checklist-edits';
const savedEdits = readLocal(editsKey,{});
const hiddenDefaults = new Set(Array.isArray(savedEdits.hidden) ? savedEdits.hidden : []);
const additions = savedEdits.additions || {};
const pendingOnly = byId('pending-only');
const checksPanel = byId('checks');
let lastRemoved;
const groups = checkGroups.map((group,index)=>({
  ...group,
  defaults:group.items.map((title,position)=>({id:index+'-'+position,title}))
}));
checksPanel.innerHTML=groups.map((group,index)=>
  '<details class="sheet checklist-group" data-group="'+index+'"'+(index===0?' open':'')+'><summary><span><strong>'+
  safe(group.title)+'</strong><small>กำหนด '+safe(group.due)+'</small></span><span class="group-count"></span></summary>'+
  '<div class="check-items"></div><form class="check-add"><label class="visually-hidden" for="new-check-'+index+
  '">รายการใหม่ในหมวด'+safe(group.title)+'</label><input id="new-check-'+index+
  '" name="title" placeholder="พิมพ์รายการใหม่" maxlength="200" required><button type="submit">เพิ่ม</button></form>'+
  '<div class="check-feedback"><span role="status"></span><button class="check-undo" type="button" hidden>ย้อนการลบ</button></div></details>'
).join('');

function listItems(index){
  return [...groups[index].defaults.filter(item=>!hiddenDefaults.has(item.id)),...(additions[index] || [])];
}

function renderCheckItems(index,section){
  const items=listItems(index);
  section.querySelector('.check-items').innerHTML=items.map(({id,title})=>
    '<div class="check-row"><label><input type="checkbox" data-check="'+safe(id)+'" '+(checklist[id]?'checked':'')+
    '><span>'+safe(title)+'</span></label><button class="check-remove" type="button" data-remove="'+safe(id)+
    '" aria-label="ลบ '+safe(title)+'">ลบ</button></div>'
  ).join('')+'<p class="check-empty muted" hidden></p>';
}
const checkSections = [...checksPanel.querySelectorAll('.checklist-group')];
checkSections.forEach((section,index)=>renderCheckItems(index,section));

function countChecks(){
  let completed=0;
  let total=0;
  for (const section of checkSections){
    const inputs=[...section.querySelectorAll('[data-check]')];
    const checked=inputs.filter(input=>input.checked).length;
    section.querySelector('.group-count').textContent=checked+'/'+inputs.length;
    for (const input of inputs) input.closest('.check-row').hidden=pendingOnly.checked && input.checked;
    const empty=section.querySelector('.check-empty');
    empty.hidden=inputs.length>0 && (!pendingOnly.checked || checked<inputs.length);
    empty.textContent=inputs.length ? 'ทำครบทุกข้อในหมวดนี้แล้ว' : 'ยังไม่มีรายการในหมวดนี้';
    total+=inputs.length;
    completed+=checked;
  }
  byId('check-count').textContent=completed+'/'+total;
  const progress=byId('check-progress');
  progress.max=total || 1;
  progress.value=completed;
}

function saveChecklistEdits(){
  return writeLocal(editsKey,{hidden:[...hiddenDefaults],additions});
}

function announceEdit(section,message){
  const saved=saveChecklistEdits();
  section.querySelector('[role="status"]').textContent=message+
    (saved?'':' · เบราว์เซอร์บันทึกไม่ได้');
  checkSections.forEach((item,index)=>{
    item.querySelector('.check-undo').hidden=lastRemoved?.group!==index;
  });
}

pendingOnly.addEventListener('change',countChecks);
checksPanel.addEventListener('change',event=>{
  const id=event.target.dataset.check;
  if(id===undefined)return;
  checklist[id]=event.target.checked;
  writeLocal(checksKey,checklist);
  countChecks();
});

checksPanel.addEventListener('submit',event=>{
  const form=event.target.closest('.check-add');
  if(!form)return;
  event.preventDefault();
  const input=form.elements.title;
  const title=input.value.trim();
  if(!title)return;
  const section=form.closest('[data-group]');
  const index=Number(section.dataset.group);
  additions[index] ||= [];
  additions[index].push({id:'custom-'+crypto.randomUUID(),title});
  form.reset();
  renderCheckItems(index,section);
  countChecks();
  announceEdit(section,'เพิ่มรายการแล้ว');
  input.focus();
});

checksPanel.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button)return;
  const section=button.closest('[data-group]');
  if(!section)return;
  const index=Number(section.dataset.group);
  const id=button.dataset.remove;
  if(id!==undefined){
    const added=additions[index] || [];
    const position=added.findIndex(item=>item.id===id);
    const item=position<0 ? groups[index].defaults.find(entry=>entry.id===id) : added[position];
    if(!item)return;
    if(position<0)hiddenDefaults.add(id);
    else added.splice(position,1);
    lastRemoved={group:index,item,position};
    renderCheckItems(index,section);
    countChecks();
    announceEdit(section,'ลบรายการแล้ว');
    section.querySelector('.check-undo').focus();
  }else if(button.matches('.check-undo') && lastRemoved?.group===index){
    const {item,position}=lastRemoved;
    if(position<0)hiddenDefaults.delete(item.id);
    else additions[index].splice(position,0,item);
    lastRemoved=undefined;
    renderCheckItems(index,section);
    countChecks();
    announceEdit(section,'คืนรายการแล้ว');
    section.querySelector('.check-add input').focus();
  }
});

byId('sources').innerHTML=sources.map(([title,url])=>link(url,title)).join(' ');
byId('credits').innerHTML=Object.entries(photos).map(([key,meta])=>'<li>' + safe(points[key]?.[0] || 'ฟูจิฤดูหนาว') +
  ' · ' + safe(meta[0]) + ' · ' + (meta[4] ? link(meta[4],meta[1]) : safe(meta[1])) + ' · ' + link(meta[2],'ภาพต้นฉบับ') + '</li>').join('');
byId('print-days').innerHTML=days.map(day=>'<article class="print-day"><h3>'+day.d+' ม.ค. · '+day.title+
  '</h3><p>'+day.stay+'</p><ol class="timeline">'+eventRows(day,true)+'</ol></article>').join('');
byId('print').addEventListener('click',()=>window.print());
byId('share').addEventListener('click',async()=>{
  const url=new URL(location.href);
  url.hash='#day-'+active.d;
  const status=byId('share-status');
  try {
    if(navigator.share) await navigator.share({title:document.title,url:url.href});
    else {await navigator.clipboard.writeText(url.href);status.textContent='คัดลอกลิงก์แล้ว';}
  } catch(error) {
    if(error.name!=='AbortError') window.prompt('คัดลอกลิงก์แผน',url.href);
  }
});

renderDay();
countChecks();
if (hashDay()) requestAnimationFrame(()=>byId('daily').scrollIntoView());
