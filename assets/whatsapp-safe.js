(function(){
  function clean(text){
    return String(text == null ? '' : text)
      .normalize('NFC')
      .replace(/\uFFFD/g,'')
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/gu,'')
      .replace(/→/g,'->')
      .replace(/[•·]/g,'-')
      .replace(/[–—]/g,'-')
      .replace(/[ \t]+\n/g,'\n')
      .replace(/\n{3,}/g,'\n\n')
      .replace(/[ \t]{2,}/g,' ')
      .trim();
  }
  function url(number,message){
    const phone=String(number||'18093161070').replace(/\D/g,'');
    return 'https://wa.me/'+phone+'?text='+encodeURIComponent(clean(message));
  }
  function open(number,message){
    const destination=url(number,message);
    const source=document.activeElement;
    const container=source?.closest('form')||source?.parentElement||document.body;
    let notice=container.querySelector('[data-whatsapp-status]');
    if(!notice){
      notice=document.createElement('p');
      notice.setAttribute('data-whatsapp-status','');
      notice.setAttribute('role','status');
      notice.style.cssText='line-height:1.6;margin:16px 0;color:inherit';
      container.appendChild(notice);
    }
    const link=document.createElement('a');
    link.href=destination;
    link.target='_blank';
    link.rel='noopener';
    link.textContent='Abrir solicitud en WhatsApp';
    link.style.cssText='text-decoration:underline;font-weight:700';
    notice.replaceChildren(
      document.createTextNode('Para que Suncar reciba tu solicitud, pulsa Enviar dentro de WhatsApp. Si WhatsApp no se abre, usa este enlace: '),
      link
    );
    const popup=window.open(destination,'_blank');
    if(popup)popup.opener=null;
  }
  window.SuncarWhatsApp={clean,url,open};
})();
