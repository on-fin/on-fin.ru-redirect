'use strict';
(function(){
  const source=new URLSearchParams(location.search);
  const modes=[['g',null],['t','tests'],['u','match']];
  const present=modes.filter(([name])=>source.has(name));
  if(!present.length)return;
  const guide=document.getElementById('guide');
  const [name,mode]=present[0], code=source.get(name)||'';
  if(present.length!==1||source.getAll(name).length!==1||!/^[a-f0-9]{10}$/i.test(code)){
    guide.textContent='В приглашении неверный код. Попроси ведущего прислать новую ссылку.';
    return;
  }
  const link=new URL('https://script.google.com/macros/s/AKfycbzjXWg7nDV6pYW_rFHU_9wiRH8r8SyiX6x4C-a82PuPQNSqYRlK-579Owqdc1zCbBrhBw/exec');
  if(mode)link.searchParams.set('mode',mode);
  link.searchParams.set('join',code.toUpperCase());
  document.getElementById('open').href=link.href;
  guide.textContent='Открываем комнату в Google Apps Script…';
  location.replace(link.href);
})();
