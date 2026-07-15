let i=0;
const cards=document.querySelectorAll('.card');
function next(){
 cards[i].classList.remove('active');
 i=Math.min(i+1,cards.length-1);
 cards[i].classList.add('active');
}
function rain(){
 for(let n=0;n<60;n++){
  const h=document.createElement('div');
  h.className='heart';
  h.innerHTML=Math.random()>0.5?'❤️':'🌹';
  h.style.left=Math.random()*100+'vw';
  h.style.animationDuration=(3+Math.random()*3)+'s';
  document.body.appendChild(h);
  setTimeout(()=>h.remove(),6000);
 }
}
