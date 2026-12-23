const descriptions={
 locked:"Locked KeyBoom panel with a gold key on a vault dial.",
 home:"Your accounts with Wi-Fi first.",
 gmail:"Gmail accounts with Weekend Studio selected.",
 profile:"Weekend Studio’s fictional sign-in details with a hidden password.",
 wifi:"Juniper House Wi-Fi with separate Show and Copy buttons."
};
const stage=document.querySelector('#stage'),shot=document.querySelector('#shot'),start=document.querySelector('#start');
const audioSwitch=document.querySelector('#audio'),movie=document.querySelector('video');
const opening=new Audio('/keyboom-assets/opening.wav'),closing=new Audio('/keyboom-assets/closeBars.wav');
let soundOn=true;
try{soundOn=localStorage.getItem('shy.keyboom.preview.sound')!=='off'}catch{}
function updateSound(){
  audioSwitch.textContent=soundOn?'Sound on':'Sound off';
  audioSwitch.setAttribute('aria-checked',String(soundOn));
  if(!soundOn){opening.pause();closing.pause()}
  movie.muted=!soundOn;
}
updateSound();
audioSwitch.onclick=()=>{
  soundOn=!soundOn;
  updateSound();
  try{localStorage.setItem('shy.keyboom.preview.sound',soundOn?'on':'off')}catch{}
};
function preview(name){
 const open=name!=='locked';
 if(soundOn && open!==stage.classList.contains('open')){
   const clip=open?opening:closing;
   opening.pause();closing.pause();
   clip.currentTime=0;
   clip.play().catch(()=>{});
 }
 stage.classList.toggle('hit',!open&&stage.classList.contains('open'));
 stage.classList.toggle('open',open);
 shot.src='/keyboom-assets/images/'+name+'.png?v=10';
 shot.alt=descriptions[name];
 start.textContent=open?'Close the bars':'Open the bars';
 document.querySelector('#description').textContent=shot.alt;
 if(innerWidth<=820 && open && document.activeElement===start)stage.scrollIntoView({block:'center'});
 document.querySelectorAll('[data-shot]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.shot===name));
}
document.querySelectorAll('[data-shot]').forEach(b=>b.onclick=()=>preview(b.dataset.shot));
start.onclick=()=>preview(stage.classList.contains('open')?'locked':'home');
document.querySelector('.latch').onclick=()=>{
 preview('home');
 document.querySelector('[data-shot="wifi"]').focus({preventScroll:true});
};
const play=document.querySelector('.play');
play.onclick=async()=>{
 if(!movie.paused){movie.pause();return}
 movie.scrollIntoView({block:'center'});
 try{await movie.play()}catch{movie.focus()}
};
movie.onplay=()=>play.textContent='Pause the demo';
movie.onpause=()=>play.textContent='Play the demo';
movie.onended=()=>play.textContent='Replay the demo';
