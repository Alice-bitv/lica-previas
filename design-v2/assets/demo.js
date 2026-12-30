/* Lica Fit — demonstração interativa baseada na ficha pública de exemplo do projeto MIT. */
(() => {
  "use strict";
  const exercises = [
    {name:"Supino reto", kg:40, reps:10, sets:4, step:2.5, target:"Quatro séries de 10. Na semana passada foi 37,5 kg.", multiplier:1},
    {name:"Crucifixo", kg:12, reps:12, sets:3, step:1, target:"Três séries de 12, um halter em cada mão.", multiplier:2},
    {name:"Tríceps na corda", kg:22.5, reps:12, sets:3, step:2.5, target:"Três séries de 12. Cotovelo parado.", multiplier:1},
  ];
  const byId = id => document.getElementById(id);
  const display = number => number.toLocaleString("pt-BR");
  const node = (tag, text, className) => {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    if (className) element.className = className;
    return element;
  };
  let exerciseIndex=0, done=0, weight=40, repetitions=10, lifted=0, intervalId=null, restActive=false, totalDone=0;
  function updateProgress(){byId("workout-progress").textContent=totalDone+"/10 séries";byId("workout-progress-bar").style.width=(totalDone*10)+"%";}
  const renderCounter = (label, value, change) => {
    const box=node("div");
    const number=node("strong", display(value()));
    box.append(node("p",label),number);
    for(const direction of [-1,1]){
      const button=node("button",direction<0?"−":"+");
      button.type="button";
      button.setAttribute("aria-label",label+": "+(direction<0?"diminuir":"aumentar"));
      button.addEventListener("click",()=>{change(direction); number.textContent=display(value())});
      box.append(button);
    }
    return box;
  };
  const render = () => {
    const entry=exercises[exerciseIndex], content=node("div"), setList=node("div",undefined,"series"), controls=node("div",undefined,"ajuste");
    content.append(node("h2",entry.name),node("p",entry.target,"alvo"));
    for(let i=0;i<entry.sets;i++) setList.append(node("i",i<done?"Feita":(i+1)+"ª",i<done?"feita":i===done?"vez":""));
    controls.append(
      renderCounter("Carga em kg",()=>weight,n=>{weight=Math.max(0,Math.min(300,weight+n*entry.step))}),
      renderCounter("Repetições",()=>repetitions,n=>{repetitions=Math.max(1,Math.min(50,repetitions+n))})
    );
    byId("exer").replaceChildren(content,setList,controls);
  };
  const clearRest = () => {
    clearInterval(intervalId); intervalId=null;
    restActive=false;byId("descanso").hidden=true;byId("fiz").disabled=false;
  };
  const resume = () => {clearRest();byId("fiz").focus({preventScroll:true})};
  const startRest = () => {
    clearRest();restActive=true;byId("fiz").disabled=true;
    let left=60;
    byId("relogio").textContent=String(left);
    byId("descanso").hidden=false;
    byId("pula").focus({preventScroll:true});
    intervalId=setInterval(()=>{left--;byId("relogio").textContent=String(left);if(left<=0)resume()},1000);
  };
  const complete = () => {
    
    const final=node("div");
    final.append(node("h2","Treino feito."),node("p","Foram "+display(lifted)+" kg no total. Você concluiu as 10 séries.","alvo"));
    byId("exer").replaceChildren(final);
    byId("fiz").textContent="De novo";
    const mascot=byId("mascote"); mascot.classList.remove("oba");void mascot.offsetWidth;mascot.classList.add("oba");
  };
  const reset = () => {
    clearRest();exerciseIndex=done=lifted=totalDone=0;updateProgress();weight=exercises[0].kg;repetitions=exercises[0].reps;
    byId("quilos").textContent="0";byId("fiz").textContent="Fiz a série";render();
  };
  byId("pula").addEventListener("click",resume);
  byId("fiz").addEventListener("click",()=>{
    if(restActive)return;
    if(exerciseIndex===exercises.length){reset();return}
    lifted+=weight*repetitions*exercises[exerciseIndex].multiplier;
    byId("quilos").textContent=display(lifted);
    done++;totalDone++;updateProgress();
    if(done===exercises[exerciseIndex].sets){
      exerciseIndex++;done=0;
      if(exerciseIndex===exercises.length){complete();return}
      weight=exercises[exerciseIndex].kg;repetitions=exercises[exerciseIndex].reps;
    }
    render();startRest();
  });
  render();
  const tabs=[...document.querySelectorAll(".aba")], shots=[...document.querySelectorAll(".shot")];
  function activate(index, focus=false){
    tabs.forEach((tab,i)=>{tab.setAttribute("aria-selected",String(i===index));tab.tabIndex=i===index?0:-1});
    shots.forEach((shot,i)=>{shot.classList.toggle("on",i===index);shot.setAttribute("aria-hidden",String(i!==index))});
    const selected=tabs[index];
    byId("tela").setAttribute("aria-labelledby",selected.id);
    byId("tela-fala").textContent=selected.dataset.fala;
    byId("open-panel").href=selected.dataset.panel;
    if(focus)selected.focus();
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener("click",()=>activate(i));
    tab.addEventListener("keydown",event=>{
      const direction={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[event.key];
      if(direction){event.preventDefault();activate((i+direction+tabs.length)%tabs.length,true)}
      else if(event.key==="Home"||event.key==="End"){event.preventDefault();activate(event.key==="Home"?0:tabs.length-1,true)}
    });
  }); activate(0);
  if("IntersectionObserver" in window){
    document.documentElement.classList.add("js");
    const observer=new IntersectionObserver(entries=>entries.forEach(({isIntersecting,target})=>{if(isIntersecting){target.classList.add("ja");observer.unobserve(target)}}),{rootMargin:"0px 0px -8% 0px"});
    document.querySelectorAll(".entra").forEach(element=>observer.observe(element));
  }
})();
