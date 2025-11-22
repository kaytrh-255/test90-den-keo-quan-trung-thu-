(function(){
    const cube = document.getElementById('cube');
    const faces = Array.from(document.querySelectorAll('.face'));
    const pauseBtn = document.getElementById('pauseBtn');
    const resumeBtn = document.getElementById('resumeBtn');
  
    function pause(){
      cube.classList.add('paused');
      cube.style.animationPlayState = 'paused';
    }
  
    function resume(){
      cube.classList.remove('paused');
      cube.style.animationPlayState = 'running';
    }
  
    faces.forEach(face=>{
      face.addEventListener('mouseenter', pause);
      face.addEventListener('mouseleave', resume);
  
      face.addEventListener('touchstart', function(e){
        e.stopPropagation();
        if(cube.classList.contains('paused')) resume(); else pause();
      }, {passive:true});
    });
  
    pauseBtn.addEventListener('click', pause);
    resumeBtn.addEventListener('click', resume);
  
    let dragging=false,lastX=0,currentRot=0;
  
    document.querySelector('.scene').addEventListener('pointerdown', e=>{
      dragging=true;lastX=e.clientX;cube.style.transition='none';
    });
  
    window.addEventListener('pointermove', e=>{
      if(!dragging) return;
      const dx = e.clientX - lastX; lastX = e.clientX;
      currentRot += dx*0.3;
      cube.style.transform = `rotateY(${currentRot}deg)`;
    });
  
    window.addEventListener('pointerup', ()=>{
      dragging=false;
      cube.style.transition='';
    });
  
    resume();
  })();
  