import {parseLengths, inspectSequence} from './core.mjs';
function update() {
  try {
    const r=inspectSequence(parseLengths($('lengths').value),$('closed').checked);
    metrics([[r.acceptedBits.toLocaleString(),'accepted text bits'],[r.eofIndex===null?'Absent':'Message '+(r.eofIndex+1),'first EOF']]);
    table(r.rows.map(row=>[row.message,row.bits.toLocaleString(),row.outcome]));
    $('map').replaceChildren(...r.rows.map(row=>{const item=document.createElement('span');item.textContent=row.bits===0?'EOF · 0':row.bits+' bits';item.className=row.message-1===r.eofIndex?'marker':'';return item;}));
    success(r.status,r.rows.map(row=>row.message+' | '+row.bits+' text bits | '+row.outcome).join('\n'));
  } catch(error) { failure(error); }
}
document.querySelectorAll('[data-example]').forEach(button=>button.addEventListener('click',()=>{
  const examples={normal:'24, 16, 0',empty:'0',missing:'24, 16',late:'24, 0, 16'};
  $('lengths').value=examples[button.dataset.example];$('closed').checked=button.dataset.example==='missing';update();
}));

const $=id=>document.getElementById(id);
let report='';
function number(id) {
  if(!$(id).value.trim()) throw new Error('Enter a value for '+$(id).labels[0].textContent+'.');
  return Number($(id).value);
}
function metrics(values) {
  $('metrics').replaceChildren(...values.map(([value,label])=>{const box=document.createElement('div');box.className='metric';const strong=document.createElement('strong'),span=document.createElement('span');strong.textContent=value;span.textContent=label;box.append(strong,span);return box;}));
}
function table(rows) {
  $('rows').replaceChildren(...rows.map(values=>{const row=document.createElement('tr');values.forEach((value,index)=>{const cell=document.createElement('td'),label=document.createElement('span');label.className='cell-label';label.setAttribute('aria-hidden','true');label.textContent=document.querySelectorAll('thead th')[index].textContent;cell.append(label,document.createTextNode(value));row.append(cell);});return row;}));
}
function success(status, details) {
  $('error').textContent='';$('status').textContent=status;$('download').disabled=false;
  report=document.title+'\nOriginal educational interpretation. Official RFC status: UNKNOWN (Legacy).\n\n'+status+'\n\n'+details+'\n\nEvidence: '+$('evidence').textContent+'\nAssumptions: '+$('assumptions').textContent+'\n';
}
function failure(error) {
  $('error').textContent=error.message;$('status').textContent='Correct the input to see a result.';
  $('metrics').replaceChildren();$('rows').replaceChildren();$('map').replaceChildren();$('download').disabled=true;report='';
}
$('download').addEventListener('click',()=>{
  if(!report)return;
  const url=URL.createObjectURL(new Blob([report],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='rfc-worksheet.txt';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
$('inputs').querySelectorAll('input,select,textarea').forEach(input=>input.addEventListener('input',update));
update();
