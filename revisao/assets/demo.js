(() => {
 const plans=[
  {title:'Supino reto',target:'Quatro séries de 10. Na semana passada foi 37,5 kg.',sets:4,kg:40,reps:10,step:2.5,mult:1},
  {title:'Crucifixo',target:'Três séries de 12, um halter em cada mão.',sets:3,kg:12,reps:12,step:1,mult:2},
  {title:'Tríceps na corda',target:'Três séries de 12. Cotovelo parado.',sets:3,kg:22.5,reps:12,step:2.5,mult:1}
 ];
 const $=id=>document.getElementById(id),fmt=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:1});
 let current=0,series=0,kg=40,reps=10,total=0,seconds=60,timer=null,resting=false,finished=false;
 const render=()=>{
  const p=plans[current]; $('exercicio').textContent=p.title;$('alvo').textContent=p.target;
  $('series').replaceChildren(...Array.from({length:p.sets},(_,i)=>{let el=document.createElement('i');el.textContent=i<series?'Feita':(i+1)+'ª';el.className=i<series?'feita':i===series?'vez':'';return el;}));
  $('carga').textContent=fmt(kg);$('reps').textContent=fmt(reps);$('quilos').textContent=fmt(total);
 };
 const stopRest=()=>{clearInterval(timer);timer=null;resting=false;$('descanso').hidden=true;$('fiz').disabled=false};
 const beginRest=()=>{resting=true;$('fiz').disabled=true;seconds=60;$('relogio').textContent=seconds;$('descanso').hidden=false;$('pula').focus({preventScroll:true});timer=setInterval(()=>{seconds--;if(seconds<=0)stopRest();else $('relogio').textContent=seconds},1000)};
 const reset=()=>{stopRest();current=0;series=0;kg=40;reps=10;total=0;finished=false;$('series').hidden=false;$('ajuste').hidden=false;$('fiz').textContent='Fiz a série';render()};
 $('kg-minus').onclick=()=>{kg=Math.max(0,kg-plans[current].step);render()};$('kg-plus').onclick=()=>{kg+=plans[current].step;render()};
 $('rep-minus').onclick=()=>{reps=Math.max(1,reps-1);render()};$('rep-plus').onclick=()=>{reps++;render()};$('pula').onclick=stopRest;
 $('fiz').onclick=()=>{if(finished){reset();return}if(resting)return;total+=kg*reps*plans[current].mult;series++;
  if(series===plans[current].sets){if(current===plans.length-1){finished=true;$('quilos').textContent=fmt(total);$('exercicio').textContent='Treino feito.';$('alvo').textContent='Foram '+fmt(total)+' kg somando tudo. É um rinoceronte. O próximo treino já sabe a carga de hoje.';$('series').hidden=true;$('ajuste').hidden=true;$('fiz').textContent='De novo';return}
  current++;series=0;kg=plans[current].kg;reps=plans[current].reps}
  render();beginRest();
 };
 const tabContent=[
  ['Evolução','O manequim mostra onde o corpo mudou desde a última avaliação.'],
  ['Treinos','Ficha pronta para imprimir ou mandar para o celular do aluno.'],
  ['Caixa','Quem venceu, quem está em aberto e quanto entrou no dia.'],
  ['CrossFit','Treino do dia com ranking, recorde pessoal e cronômetro na TV.']
 ];
 const tabs=[...document.querySelectorAll('[role="tab"]')],panels=[...document.querySelectorAll('.shot')];
 function select(index,focus=false){tabs.forEach((t,i)=>{t.setAttribute('aria-selected',String(i===index));t.tabIndex=i===index?0:-1;panels[i].hidden=i!==index;});$('tela').setAttribute('aria-labelledby',tabs[index].id);$('tela-fala').textContent=tabContent[index][1];if(focus)tabs[index].focus();}
 tabs.forEach((t,i)=>{t.addEventListener('click',()=>select(i));t.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();select(e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length,true)}})});select(0);reset();
})();
