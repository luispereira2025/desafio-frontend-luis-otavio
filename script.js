const EMAIL_RE = /^(([^<>()\[\]\\.,;:\s@\"]+(\.[^<>()\[\]\\.,;:\s@\"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

function showError(id, msg){ const el=document.getElementById(id); if(el) el.textContent=msg; }
function clearErrors(){ ['err-nome','err-sobrenome','err-email','err-idade'].forEach(id=>showError(id,'')); }

function collectAndValidateForm(){
  clearErrors();
  const nome=document.getElementById('nome').value.trim();
  const sobrenome=document.getElementById('sobrenome').value.trim();
  const email=document.getElementById('email').value.trim();
  const idade=Number(document.getElementById('idade').value);
  let ok=true;

  if(nome.length<3||nome.length>50){ showError('err-nome','Nome deve ter entre 3 e 50 caracteres.'); ok=false; }
  if(sobrenome.length<3||sobrenome.length>50){ showError('err-sobrenome','Sobrenome deve ter entre 3 e 50 caracteres.'); ok=false; }
  if(!EMAIL_RE.test(email)){ showError('err-email','E-mail inválido.'); ok=false; }
  if(!Number.isInteger(idade)||idade<=0||idade>=120){ showError('err-idade','Idade deve ser um inteiro entre 1 e 119.'); ok=false; }

  return ok ? {nome,sobrenome,email,idade} : null;
}

function escapeHtml(s){ return String(s).replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;','\'':'&apos;'}[c])); }

(function(){
  const edit=sessionStorage.getItem('editSubmission');
  if(edit){
    const data=JSON.parse(edit);
    if(document.getElementById('nome')){
      document.getElementById('nome').value=data.nome||'';
      document.getElementById('sobrenome').value=data.sobrenome||'';
      document.getElementById('email').value=data.email||'';
      document.getElementById('idade').value=data.idade||'';
      sessionStorage.removeItem('editSubmission');
    }
  }
})();