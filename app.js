const _0xc299a=_0x36b5;function _0x36b5(_0xa19af5,_0x15ab8f){_0xa19af5=_0xa19af5-0x1f0;const _0x2810a8=_0x2810();let _0x36b514=_0x2810a8[_0xa19af5];return _0x36b514;}(function(_0x161188,_0x301ef0){const _0x2a96e0=_0x36b5,_0x54b0be=_0x161188();while(!![]){try{const _0x13bffb=parseInt(_0x2a96e0(0x22a))/0x1+parseInt(_0x2a96e0(0x225))/0x2*(parseInt(_0x2a96e0(0x244))/0x3)+-parseInt(_0x2a96e0(0x295))/0x4+parseInt(_0x2a96e0(0x272))/0x5+parseInt(_0x2a96e0(0x269))/0x6+parseInt(_0x2a96e0(0x28d))/0x7+-parseInt(_0x2a96e0(0x267))/0x8;if(_0x13bffb===_0x301ef0)break;else _0x54b0be['push'](_0x54b0be['shift']());}catch(_0x4be892){_0x54b0be['push'](_0x54b0be['shift']());}}}(_0x2810,0x962eb));const SUPABASE_URL='https://wiwqnlhavvmhnwmoyjtw.supabase.co',SUPABASE_KEY=_0xc299a(0x27c),ADMIN_UID=_0xc299a(0x250);let db=null;try{window['supabase']&&typeof window[_0xc299a(0x1f3)][_0xc299a(0x21b)]===_0xc299a(0x1fe)&&(db=window[_0xc299a(0x1f3)][_0xc299a(0x21b)](SUPABASE_URL,SUPABASE_KEY));}catch(_0x2b0b3e){console['error']('Error\x20de\x20Supabase:',_0x2b0b3e);}let isAdmin=![],isPasswordRecovery=false,secret2Interval=null,secret2Seconds=0x1e,secret2Finished=![];function show(_0x522cb7){const _0x367e5f=_0xc299a,_0x1e7588=['home','docs',_0x367e5f(0x263),'secret',_0x367e5f(0x227),'updates'];if(!_0x1e7588[_0x367e5f(0x247)](_0x522cb7))return;document[_0x367e5f(0x284)](_0x367e5f(0x22b))['forEach'](_0x5763f0=>{const _0x18002e=_0x367e5f;_0x5763f0['classList'][_0x18002e(0x279)](_0x18002e(0x1fd));}),document['getElementById'](_0x522cb7)[_0x367e5f(0x281)]['add']('active'),document[_0x367e5f(0x20a)][_0x367e5f(0x281)][_0x367e5f(0x23f)]('secret-mode',_0x522cb7===_0x367e5f(0x21e)),document[_0x367e5f(0x20a)][_0x367e5f(0x281)][_0x367e5f(0x23f)]('secret2-mode',_0x522cb7===_0x367e5f(0x227));if(_0x522cb7==='secret'){const _0x349c6b=document['getElementById']('secretMessage');_0x349c6b[_0x367e5f(0x226)]='',_0x349c6b[_0x367e5f(0x24c)][_0x367e5f(0x21d)]=_0x367e5f(0x1f9), _0x349c6b['textContent']='';}

if (
    _0x522cb7 === 'secret' &&
    typeof window.recordSecretUnlock === 'function'
) {
    window.recordSecretUnlock('secret1');
}

_0x522cb7===_0x367e5f(0x227)&&resetSecret2Challenge(),updateDetector();} async function secretCheck() {
  const message = document.getElementById('secretMessage');

  message.className = '';
  message.style.display = 'block';
  message.textContent = 'PASO 1: Iniciando verificación...';

  try {
    if (!db) {
      message.className = 'secret-denied';
      message.textContent = 'ERROR: Supabase no está inicializado.';
      return;
    }

    message.textContent = 'PASO 2: Comprobando sesión...';

    const { data, error } = await db.auth.getSession();

    if (error) throw error;

    const session = data.session;

    if (!session) {
      message.className = 'secret-denied';
      message.textContent = 'ERROR: No se encontró una sesión activa.';
      return;
    }

    message.textContent = 'PASO 3: Enviando solicitud a Supabase...';

    const response = await fetch(
      SUPABASE_URL + '/functions/v1/verify-secret',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SUPABASE_KEY,
          'Authorization': 'Bearer ' + session.access_token
        },
        body: JSON.stringify({
          challenge: 'secret1_admin'
        })
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        'Respuesta HTTP ' + response.status + ': ' + errorText
      );
    }

    message.textContent = 'PASO 4: Procesando respuesta...';

    const result = await response.json();

    if (result.correct === true) {
      message.className = 'secret-allowed';
      message.textContent =
        '(1 + 1 - 3 + 9 + 10 - 6 - 4)';
    } else {
      message.className = 'secret-denied';
      message.textContent =
        'VERIFICACIÓN RECHAZADA: Supabase no reconoció al administrador.';
    }

  } catch (error) {
    console.error('Error en Secreto 1:', error);
    message.className = 'secret-denied';
    message.textContent = 'ERROR: ' + error.message;
  }
}
 function startSecret2Challenge(){const _0x49b6c3=_0xc299a;if(secret2Finished)return;const _0x1fc4df=document['getElementById'](_0x49b6c3(0x201)),_0x2a3eaf=document[_0x49b6c3(0x27d)](_0x49b6c3(0x251));_0x2a3eaf['style']['display']='none',_0x2a3eaf[_0x49b6c3(0x226)]=_0x49b6c3(0x21f),_0x1fc4df[_0x49b6c3(0x24c)]['display']=_0x49b6c3(0x241),secret2Seconds=0x1e,document['getElementById'](_0x49b6c3(0x229))['textContent']=0x1e,document[_0x49b6c3(0x27d)](_0x49b6c3(0x203))['value']='',clearInterval(secret2Interval),secret2Interval=setInterval(()=>{const _0xc3047e=_0x49b6c3;secret2Seconds--,document[_0xc3047e(0x27d)](_0xc3047e(0x229))[_0xc3047e(0x260)]=secret2Seconds,secret2Seconds<=0x0&&(clearInterval(secret2Interval),finishSecret2(![]));},0x3e8);}function submitSecret2Answer(){const _0x4f9fd2=_0xc299a;if(secret2Finished)return;const _0x2de2cc=document['getElementById'](_0x4f9fd2(0x203))[_0x4f9fd2(0x234)];if(!_0x2de2cc)return;finishSecret2(_0x2de2cc==='8');} function finishSecret2(correct) {
    clearInterval(secret2Interval);
    secret2Finished = true;

    const challenge = document.getElementById('secret2Challenge');
    const result = document.getElementById('secret2Result');

    if (challenge) {
        challenge.style.display = 'none';
    }

    if (!result) {
        alert('No se encontró el cuadro de resultado del Secreto 2.');
        return;
    }

    result.style.display = 'block';

    if (correct) {
        if (typeof window.recordSecretUnlock === 'function') {
            window.recordSecretUnlock('secret2');
        }

        result.className = 'secret2-result secret2-success';
        result.innerHTML =
            '01000001 01100010 01100001 01101010 01101111' +
            '<button class="secret2-close" onclick="window.closeSecret2Result()">X</button>';

    } else {
        result.className = 'secret2-result secret2-failure';
        result.innerHTML =
            'ACCESO DENEGADO' +
            '<button class="secret2-close" onclick="window.closeSecret2Result()">X</button>';
    }
}

window.closeSecret2Result = function() {
    const result = document.getElementById('secret2Result');

    if (result) {
        result.style.display = 'none';
    }
};
         
function resetSecret2Challenge(){const _0x577ded=_0xc299a;clearInterval(secret2Interval),secret2Finished=![],secret2Seconds=0x1e,document['getElementById'](_0x577ded(0x201))[_0x577ded(0x24c)]['display']=_0x577ded(0x1f9),document[_0x577ded(0x27d)](_0x577ded(0x251))['style'][_0x577ded(0x21d)]='none',document['getElementById']('secret2Timer')['textContent']='30',document['getElementById']('secret2Answer')['value']='';}function revealSecret2Bottom(){const _0x33f5c5=_0xc299a;document[_0x33f5c5(0x27d)](_0x33f5c5(0x22f))['style'][_0x33f5c5(0x21d)]=_0x33f5c5(0x241);}function checkSecret2Bottom(){const _0x65bdd2=_0xc299a,_0x3ebd34=document['getElementById']('secret2BottomInput')['value'];document['getElementById'](_0x65bdd2(0x26a))['style']['display']=_0x3ebd34===_0x65bdd2(0x233)?_0x65bdd2(0x241):_0x65bdd2(0x1f9);}function closeSecret2Abajo(){const _0x40c82a=_0xc299a;document[_0x40c82a(0x27d)](_0x40c82a(0x26a))['style']['display']='none';} 



function updateAdmin() {
  document.body.classList.toggle('admin-mode', isAdmin);

  document.querySelectorAll('.adminOnly').forEach(element => {
    if (!isAdmin) {
      element.style.display = 'none';
    } else {
      element.style.display =
        element.tagName === 'DIV' ? 'block' : 'inline-block';
    }
  });

  const restorePanel = document.getElementById('restorePanel');

  if (restorePanel) {
    restorePanel.style.display = isAdmin ? 'block' : 'none';
  }

  const consolePage = document.getElementById('githubConsolePage');

  if (consolePage && consolePage.style.display === 'flex') {
    ['jsTestPanel', 'secretDetector'].forEach(id => {
      const panel = document.getElementById(id);

      if (panel) {
        panel.style.display = 'none';
      }
    });
  }

  updateDetector();

  if (typeof window.renderProfileLevels === 'function') {
    window.renderProfileLevels();
  }
}

if (typeof window.updateLevel2UI === 'function') {
  window.updateLevel2UI();
}



function toggleLogin(){const _0x3d677c=_0xc299a,_0xcb7955=document[_0x3d677c(0x27d)]('loginPanel');_0xcb7955[_0x3d677c(0x24c)][_0x3d677c(0x21d)]=_0xcb7955['style'][_0x3d677c(0x21d)]==='block'?'none':_0x3d677c(0x241);}function loginMessage(_0x2a1397,_0x140c54=_0xc299a(0x25a)){const _0x1e3145=_0xc299a,_0x152420=document[_0x1e3145(0x27d)]('loginMessage');_0x152420[_0x1e3145(0x260)]=_0x2a1397,_0x152420['style'][_0x1e3145(0x22c)]=_0x140c54;}async function adminLogin(){const _0x31e6b9=_0xc299a,_0xc819e1=document[_0x31e6b9(0x27d)]('adminEmail')['value'],_0xf252ca=document[_0x31e6b9(0x27d)](_0x31e6b9(0x27e))['value'];if(_0xc819e1['trim']()[_0x31e6b9(0x28a)]()==='celeste'&&_0xf252ca[_0x31e6b9(0x1f1)]()['toLowerCase']()===_0x31e6b9(0x24b)){document[_0x31e6b9(0x27d)](_0x31e6b9(0x26e))[_0x31e6b9(0x234)]='',document['getElementById']('adminPassword')['value']='',document[_0x31e6b9(0x27d)](_0x31e6b9(0x261))['style'][_0x31e6b9(0x21d)]=_0x31e6b9(0x1f9),show(_0x31e6b9(0x227));return;}const _0x312a74=_0xc819e1['trim']();if(!_0x312a74||!_0xf252ca){loginMessage(_0x31e6b9(0x23e),_0x31e6b9(0x23c));return;}if(!db){loginMessage(_0x31e6b9(0x236),'#ff2020');return;}const _0x87d21d=document['getElementById']('loginButton');_0x87d21d['disabled']=!![],_0x87d21d[_0x31e6b9(0x260)]=_0x31e6b9(0x275),loginMessage('Conectando\x20con\x20Supabase...');try{const {data:_0xbbf9c2,error:_0x464536}=await db['auth'][_0x31e6b9(0x280)]({'email':_0x312a74,'password':_0xf252ca});if(_0x464536)throw _0x464536;if(!_0xbbf9c2[_0x31e6b9(0x232)]||_0xbbf9c2['user']['id']!==ADMIN_UID){const _0xb48302=_0xbbf9c2[_0x31e6b9(0x232)]?.['id']||_0x31e6b9(0x1fb);await db['auth'][_0x31e6b9(0x253)](),isAdmin=![],updateAdmin(),loginMessage('UID\x20INCORRECTO.\x20Cuenta:\x20'+_0xb48302+'\x20|\x20Administrador:\x20'+ADMIN_UID,_0x31e6b9(0x23c));return;}const {data:_0x51d526,error:_0x157717}=await db[_0x31e6b9(0x28b)][_0x31e6b9(0x274)]();if(_0x157717||_0x51d526[_0x31e6b9(0x232)]?.['id']!==ADMIN_UID){await db[_0x31e6b9(0x28b)][_0x31e6b9(0x253)](),isAdmin=![],updateAdmin(),loginMessage(_0x31e6b9(0x200),_0x31e6b9(0x23c));return;}isAdmin=!![],updateAdmin(),document[_0x31e6b9(0x27d)](_0x31e6b9(0x261))[_0x31e6b9(0x24c)][_0x31e6b9(0x21d)]=_0x31e6b9(0x1f9),document[_0x31e6b9(0x27d)](_0x31e6b9(0x27e))['value']='',await loadDocs(),alert('¡Administrador\x20activado!');}catch(_0x304e6f){loginMessage('Error:\x20'+_0x304e6f[_0x31e6b9(0x246)],'#ff2020');}finally{_0x87d21d['disabled']=![],_0x87d21d['textContent']=_0x31e6b9(0x257);}}async function logout(){const _0x31d590=_0xc299a;if(!db){alert('No\x20hay\x20conexión\x20con\x20Supabase.');return;}try{const {error:_0x18e573}=await db[_0x31d590(0x28b)]['signOut']();if(_0x18e573)throw _0x18e573;isAdmin=![],updateAdmin(),await loadDocs(),show(_0x31d590(0x27f)),alert(_0x31d590(0x25d));}catch(_0x52b535){alert('Error:\x20'+_0x52b535['message']);}} 
async function checkSession() {
  if (!db) {
    isAdmin = false;
    updateAdmin();
    document.getElementById('loginMessage').textContent =
      'No se pudo conectar con Supabase.';
    return;
  }

  try {
    const { data, error } = await db.auth.getUser();

    if (error) throw error;

    if (isPasswordRecovery) {
      isAdmin = false;
    } else {
      isAdmin = data.user?.id === ADMIN_UID;
    }

  } catch (error) {
    console.error('Error verificando sesión:', error);
    isAdmin = false;
  }

    updateAdmin();

  window.dispatchEvent(
    new Event("admin-session-ready")
  );

  await loadDocs();
}
db&&db['auth'][_0xc299a(0x215)]((_0xe76c13,_0x57d10a)=>{

  if (_0xe76c13 === 'PASSWORD_RECOVERY') {
    isPasswordRecovery = true;
    isAdmin = false;
    updateAdmin();
    show('docs');

    const loginPanel = document.getElementById('loginPanel');
    const recoveryPanel = document.getElementById('passwordRecoveryPanel');

    if (loginPanel) loginPanel.style.display = 'none';
    if (recoveryPanel) recoveryPanel.style.display = 'block';

    return;
  }

  const previousAdmin = isAdmin;

  if (isPasswordRecovery) {
    isAdmin = false;
    updateAdmin();
    return;
  }

    isAdmin = _0x57d10a?.[_0xc299a(0x232)]?.['id'] === ADMIN_UID;
  updateAdmin();

if (typeof window.updateLevel2UI === "function") {
  window.updateLevel2UI();
}

  window.dispatchEvent(
    new Event("admin-session-ready")
  );

});function editSection(_0x17fc91){const _0x1462e9=_0xc299a;if(!isAdmin)return;const _0x5a8d5e=document['getElementById'](_0x17fc91+_0x1462e9(0x291)),_0x268e2e=document[_0x1462e9(0x27d)](_0x17fc91+_0x1462e9(0x245));if(!_0x5a8d5e||!_0x268e2e)return;const _0xa44280=prompt(_0x1462e9(0x1f7),_0x5a8d5e[_0x1462e9(0x260)]);_0xa44280!==null&&_0xa44280[_0x1462e9(0x1f1)]()&&(_0x5a8d5e['textContent']=_0xa44280[_0x1462e9(0x1f1)]());const _0xd0ed99=prompt(_0x1462e9(0x237),_0x268e2e['textContent']);_0xd0ed99!==null&&_0xd0ed99[_0x1462e9(0x1f1)]()&&(_0x268e2e['textContent']=_0xd0ed99[_0x1462e9(0x1f1)]());}function _0x2810(){const _0x465b38=['11416xokDIi','className','secret2','alt','secret2Timer','347732GnBPNc','.page','color','from','.page.active','secret2HiddenArea','Descargar','Señal\x20detectada','user','Abajo','value','\x20copia(s)\x20de\x20seguridad.\x0a\x0a','No\x20se\x20pudo\x20conectar\x20con\x20Supabase.','Nueva\x20descripción:','getSession','Error\x20al\x20eliminar:\x20','length','Documento\x20eliminado\x20correctamente','#ff2020','getClientRects','Escribe\x20tu\x20correo\x20y\x20contraseña','toggle','card','block','.secret-trigger','Sesión\x20administrativa\x20no\x20válida.','66OYgVPM','Description','message','includes','Error\x20creando\x20la\x20copia.','CREAR\x20COPIA\x20DE\x20SEGURIDAD','detectorText','celeste','style','Error\x20al\x20eliminar\x20documento:','button','secret-denied','a899ab31-456a-40dc-b03d-af59182afd41','secret2Result','getBoundingClientRect','signOut','Acceso\x20administrativo\x20requerido.','publicUrl','top','INICIAR\x20SESIÓN','detectorPercentage','insert','#87CEFA','documents','img','Sesión\x20cerrada','POST','No\x20se\x20confirmó\x20la\x20creación\x20de\x20la\x20copia.','textContent','loginPanel','testJS','class','Bearer\x20','¡Copia\x20de\x20seguridad\x20creada\x20correctamente!\x0a\x0a','secret2-result\x20secret2-success','11263920VmlsGm','No\x20hay\x20botones\x20activos','3704796RwWuEO','secret2AbajoResult','round','clientX','push','adminEmail','.adminOnly','getPublicUrl','clientY','4794680aZSgfR','Eliminar','getUser','CONECTANDO...','cover_path','jsStatus','Acceso\x20Restringido.\x20Nivel\x20insuficiente.','remove','click','innerHTML','sb_publishable_vQHchnFMXr4K5NuWYZD3HA_bXXpyHxZ','getElementById','adminPassword','home','signInWithPassword','classList','blue','filter','querySelectorAll','error','div','confirmationRequired','createElement','docName','toLowerCase','auth','file','8255688KTGkmK','href','documentos','image/gif','Title','created_at','cover_url','upload','4823828ODUYxW','json','cover','trim','Error:\x20','supabase','/functions/v1/dynamic-handler','No\x20se\x20pudo\x20conectar\x20con\x20el\x20servicio.','randomUUID','Nuevo\x20título:','-cover','none','?download','No\x20disponible','show','active','function','secret2-result\x20secret2-failure','No\x20se\x20pudo\x20verificar\x20la\x20cuenta.','secret2Challenge','onclick','secret2Answer','height','No\x20hay\x20documentos\x20disponibles.','type','max','append','name','body','width','admin-mode','Buscando\x20proximidad...','DIV','forEach','Total\x20de\x20copias:\x20','querySelector','addEventListener','files','Error\x20al\x20agregar\x20el\x20documento:\x20','onAuthStateChange','secretMessage','Completa\x20el\x20nombre\x20y\x20selecciona\x20un\x20PDF','.pdf','Señal\x20débil','download','createClient','Cargando\x20documentos...','display','secret','secret2-result','delete','detectorBar','storage','¿Eliminar\x20este\x20documento?','select'];_0x2810=function(){return _0x465b38;};return _0x2810();}async function loadDocs() {
  const container = document.getElementById('documents');

  if (!container) return;

  if (!db) {
    container.textContent = 'Servicio de documentos no disponible.';
    return;
  }

  container.textContent = 'Cargando documentos...';

  try {
    const { data: documents, error } = await db
      .from('documents')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    container.replaceChildren();

    if (!documents || documents.length === 0) {
      container.textContent = 'No hay documentos disponibles.';
      return;
    }

    // Los conteos se solicitan únicamente durante una sesión administrativa.
    let backupCounts = null;

    if (isAdmin) {
      try {
        const { data: sessionData, error: sessionError } =
          await db.auth.getSession();

        if (sessionError) throw sessionError;

        const session = sessionData?.session;

        if (!session || session.user.id !== ADMIN_UID) {
          throw new Error('Sesión administrativa no válida.');
        }

        const response = await fetch(
          SUPABASE_URL + '/functions/v1/dynamic-handler',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'apikey': SUPABASE_KEY,
              'Authorization': 'Bearer ' + session.access_token
            },
            body: JSON.stringify({ action: 'getBackupCounts' })
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.error || result.message ||
            'No se pudieron consultar los conteos de copias.'
          );
        }

        backupCounts = result.counts || {};
      } catch (countError) {
        console.error('Error consultando conteos de copias:', countError);
      }
    }

    documents.forEach(doc => {
      const card = document.createElement('div');
      card.className = 'card';

      const image = document.createElement('img');
      image.src = doc.cover_url ||
        'https://placehold.co/400x200/101010/39FF14?text=DOCUMENTO';
      image.alt = 'Portada del documento';

      const title = document.createElement('h3');
      title.textContent = doc.name;

      const downloadButton = document.createElement('button');
      downloadButton.className = 'green';
      downloadButton.textContent = 'Descargar';
      downloadButton.onclick = () => {
        if (!doc.file_url) return;

        const link = document.createElement('a');
        link.href = doc.file_url + '?download';
        link.download = '';
        document.body.appendChild(link);
        link.click();
        link.remove();
      };

      card.append(image, title, downloadButton);

      if (isAdmin) {
        const backupCount = document.createElement('p');
        backupCount.className = 'backup-count';
        backupCount.style.margin = '10px 0';
        backupCount.style.fontSize = '0.9em';
        backupCount.style.color = '#87CEFA';
        backupCount.textContent = backupCounts
          ? 'Copias de seguridad: ' + (backupCounts[doc.id] ?? 0)
          : 'Copias de seguridad: No disponible';
        card.appendChild(backupCount);

        const backupButton = document.createElement('button');
        backupButton.className = 'blue';
        backupButton.textContent = 'CREAR COPIA DE SEGURIDAD';
        backupButton.onclick = () => crearCopiaSeguridad(doc);
        card.appendChild(backupButton);

        const deleteButton = document.createElement('button');
        deleteButton.className = 'red';
        deleteButton.textContent = 'Eliminar';
        deleteButton.onclick = () => deleteDoc(doc);
        card.appendChild(deleteButton);
      }

      container.appendChild(card);
    });
  } catch (error) {
    console.error(error);
    container.textContent = 'Error cargando documentos: ' + error.message;
  }
}async function addDoc(){const _0x7cbb6=_0xc299a;if(!isAdmin||!db)return;const _0x487c1b=document['getElementById'](_0x7cbb6(0x289))['value']['trim'](),_0x1947ed=document['getElementById'](_0x7cbb6(0x28c))[_0x7cbb6(0x213)][0x0],_0x311249=document[_0x7cbb6(0x27d)]('cover')[_0x7cbb6(0x213)][0x0];if(!_0x487c1b||!_0x1947ed){alert(_0x7cbb6(0x217));return;}if(_0x1947ed[_0x7cbb6(0x206)]!=='application/pdf'){alert('Selecciona\x20un\x20PDF\x20válido');return;}if(_0x1947ed['size']===0x0){alert('El\x20PDF\x20está\x20vacío');return;}if(_0x1947ed['size']>0x14*0x400*0x400){alert('El\x20PDF\x20no\x20puede\x20superar\x20los\x2020\x20MB');return;}const _0x553324=['image/jpeg','image/png','image/webp',_0x7cbb6(0x290)];if(_0x311249&&!_0x553324['includes'](_0x311249['type'])){alert('Formato\x20de\x20imagen\x20no\x20permitido');return;}if(_0x311249&&_0x311249['size']>0x32*0x400*0x400){alert('La\x20imagen\x20no\x20puede\x20superar\x20los\x2050\x20MB');return;}const _0x4a3f49=crypto[_0x7cbb6(0x1f6)](),_0x5c8874=_0x4a3f49+_0x7cbb6(0x218);let _0x4b64b9=null,_0x5856c5=[];try{let _0xf9cdd3=await db[_0x7cbb6(0x222)]['from']('documentos')[_0x7cbb6(0x294)](_0x5c8874,_0x1947ed,{'contentType':'application/pdf'});if(_0xf9cdd3['error'])throw _0xf9cdd3[_0x7cbb6(0x285)];_0x5856c5[_0x7cbb6(0x26d)](_0x5c8874);const _0x4c9832=db[_0x7cbb6(0x222)][_0x7cbb6(0x22d)]('documentos')[_0x7cbb6(0x270)](_0x5c8874)['data']['publicUrl'];let _0x495d0b=null;if(_0x311249){_0x4b64b9=_0x4a3f49+_0x7cbb6(0x1f8),_0xf9cdd3=await db[_0x7cbb6(0x222)][_0x7cbb6(0x22d)](_0x7cbb6(0x28f))['upload'](_0x4b64b9,_0x311249,{'contentType':_0x311249[_0x7cbb6(0x206)]});if(_0xf9cdd3[_0x7cbb6(0x285)])throw _0xf9cdd3[_0x7cbb6(0x285)];_0x5856c5[_0x7cbb6(0x26d)](_0x4b64b9),_0x495d0b=db['storage']['from'](_0x7cbb6(0x28f))['getPublicUrl'](_0x4b64b9)['data'][_0x7cbb6(0x255)];}const {error:_0x3fe52e}=await db['from']('documents')[_0x7cbb6(0x259)]([{'name':_0x487c1b,'file_url':_0x4c9832,'file_path':_0x5c8874,'cover_url':_0x495d0b,'cover_path':_0x4b64b9}]);if(_0x3fe52e)throw _0x3fe52e;document['getElementById'](_0x7cbb6(0x289))[_0x7cbb6(0x234)]='',document[_0x7cbb6(0x27d)]('file')['value']='',document[_0x7cbb6(0x27d)](_0x7cbb6(0x1f0))[_0x7cbb6(0x234)]='',alert('Documento\x20agregado\x20correctamente'),await loadDocs();}catch(_0x487362){console[_0x7cbb6(0x285)](_0x487362);if(_0x5856c5['length'])try{const {error:_0x56baae}=await db[_0x7cbb6(0x222)][_0x7cbb6(0x22d)](_0x7cbb6(0x28f))[_0x7cbb6(0x279)](_0x5856c5);if(_0x56baae)console[_0x7cbb6(0x285)](_0x56baae);}catch(_0x5643ef){console['error'](_0x5643ef);}alert(_0x7cbb6(0x214)+_0x487362['message']);}}async function deleteDoc(_0x409903){const _0x22add1=_0xc299a;if(!isAdmin||!db||!_0x409903?.['id'])return;if(!confirm(_0x22add1(0x223)))return;const _0x3a606b=[_0x409903['file_path'],_0x409903[_0x22add1(0x276)]][_0x22add1(0x283)](_0x5a7d9d=>typeof _0x5a7d9d==='string'&&_0x5a7d9d[_0x22add1(0x1f1)]()!=='');try{if(_0x3a606b[_0x22add1(0x23a)]){const {error:_0x5fd01}=await db[_0x22add1(0x222)][_0x22add1(0x22d)]('documentos')['remove'](_0x3a606b);if(_0x5fd01)throw new Error('No\x20se\x20pudieron\x20eliminar\x20los\x20archivos.\x20'+'El\x20registro\x20se\x20conservará.\x20'+_0x5fd01[_0x22add1(0x246)]);}const {error:_0x417126}=await db[_0x22add1(0x22d)]('documents')[_0x22add1(0x220)]()['eq']('id',_0x409903['id']);if(_0x417126)throw new Error('Los\x20archivos\x20fueron\x20eliminados,\x20pero\x20no\x20se\x20pudo\x20'+'eliminar\x20el\x20registro.\x20'+_0x417126[_0x22add1(0x246)]);alert(_0x22add1(0x23b)),await loadDocs();}catch(_0x173d10){console[_0x22add1(0x285)](_0x22add1(0x24d),_0x173d10),alert(_0x22add1(0x239)+_0x173d10['message']),await loadDocs();}}async function crearCopiaSeguridad(doc, confirmDuplicate = false) {
  if (!isAdmin || !db || !doc || !doc.id) {
    alert('Acceso administrativo requerido.');
    return;
  }

  if (
    !confirmDuplicate &&
    !confirm('¿Crear una copia de seguridad de "' + doc.name + '"?')
  ) {
    return;
  }

  try {
    const { data: sessionData, error: sessionError } =
      await db.auth.getSession();

    if (sessionError) throw sessionError;

    const session = sessionData?.session;

    if (!session || session.user.id !== ADMIN_UID) {
      throw new Error('Sesión administrativa no válida.');
    }

    const response = await fetch(
      SUPABASE_URL + '/functions/v1/dynamic-handler',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SUPABASE_KEY,
          'Authorization': 'Bearer ' + session.access_token
        },
        body: JSON.stringify({
          documentId: doc.id,
          confirmDuplicate: confirmDuplicate
        })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.error || result.message || 'Error creando la copia.'
      );
    }

    if (result.confirmationRequired) {
      const confirmed = confirm(
        'Este documento ya tiene ' + result.existingCount +
        ' copia(s) de seguridad.\n\n¿Deseas crear otra copia?'
      );

      if (confirmed) {
        await crearCopiaSeguridad(doc, true);
      }

      return;
    }

    if (!result.success) {
      throw new Error(
        result.error || 'No se confirmó la creación de la copia.'
      );
    }

    alert(
      '¡Copia de seguridad creada correctamente!\n\n' +
      'Documento: ' + doc.name +
      '\nTotal de copias: ' + result.totalBackups
    );

    console.log('Resultado de la copia:', result);

    // Actualiza el conteo visible en las tarjetas.
    await loadDocs();
  } catch (error) {
    console.error('Error de copia de seguridad:', error);
    alert('Error: ' + error.message);
  }
}function getSecretTargets(){const _0x1258d0=_0xc299a,_0x15d336=document[_0x1258d0(0x211)](_0x1258d0(0x22e));if(!_0x15d336)return[];const _0x260678={'home':[_0x1258d0(0x242)],'secret2':['.secret2-trigger','.secret2-bottom-hotspot']},_0x38af66=_0x260678[_0x15d336['id']]||[];return _0x38af66['map'](_0x6a63c9=>_0x15d336[_0x1258d0(0x211)](_0x6a63c9))['filter'](_0x2bcce1=>_0x2bcce1&&_0x2bcce1[_0x1258d0(0x23d)]()['length']>0x0);}function updateDetector(){const _0x1d955c=_0xc299a;if(!isAdmin)return;const _0x24aa7e=document[_0x1d955c(0x27d)]('detectorPercentage'),_0x3ed3af=document[_0x1d955c(0x27d)](_0x1d955c(0x221)),_0x10d5bf=document['getElementById']('detectorText');if(!_0x24aa7e||!_0x3ed3af||!_0x10d5bf)return;_0x24aa7e['textContent']='0%',_0x3ed3af[_0x1d955c(0x24c)][_0x1d955c(0x20b)]='0%',_0x10d5bf[_0x1d955c(0x260)]='Buscando\x20proximidad...';}function measureSecretProximity(_0x437a6c,_0x2e6534){const _0x1f6019=_0xc299a;if(!isAdmin)return;const _0x52855c=getSecretTargets(),_0xa6038f=document['getElementById'](_0x1f6019(0x258)),_0x3759c0=document[_0x1f6019(0x27d)](_0x1f6019(0x221)),_0x1068f1=document[_0x1f6019(0x27d)](_0x1f6019(0x24a));if(!_0x52855c['length']){_0xa6038f['textContent']='0%',_0x3759c0[_0x1f6019(0x24c)]['width']='0%',_0x1068f1[_0x1f6019(0x260)]=_0x1f6019(0x268);return;}let _0x24705a=Infinity;_0x52855c[_0x1f6019(0x20f)](_0x1591a5=>{const _0x1b5569=_0x1f6019,_0x5e77d4=_0x1591a5[_0x1b5569(0x252)](),_0x27f6ad=_0x5e77d4['left']+_0x5e77d4[_0x1b5569(0x20b)]/0x2,_0xbd2625=_0x5e77d4[_0x1b5569(0x256)]+_0x5e77d4[_0x1b5569(0x204)]/0x2,_0x3cf1ea=Math['hypot'](_0x437a6c-_0x27f6ad,_0x2e6534-_0xbd2625);_0x24705a=Math['min'](_0x24705a,_0x3cf1ea);});const _0xb30d42=Math[_0x1f6019(0x207)](0x0,Math['min'](0x64,Math[_0x1f6019(0x26b)]((0x1-_0x24705a/0x15e)*0x64)));_0xa6038f['textContent']=_0xb30d42+'%',_0x3759c0[_0x1f6019(0x24c)][_0x1f6019(0x20b)]=_0xb30d42+'%';if(_0xb30d42>=0x50)_0x1068f1[_0x1f6019(0x260)]='¡Muy\x20cerca!';else{if(_0xb30d42>=0x28)_0x1068f1[_0x1f6019(0x260)]=_0x1f6019(0x231);else _0xb30d42>0x0?_0x1068f1['textContent']=_0x1f6019(0x219):_0x1068f1[_0x1f6019(0x260)]=_0x1f6019(0x20d);}}document[_0xc299a(0x212)]('pointermove',_0xa0ed8a=>{const _0x287a51=_0xc299a;if(!isAdmin)return;measureSecretProximity(_0xa0ed8a[_0x287a51(0x26c)],_0xa0ed8a['clientY']);}),document[_0xc299a(0x212)]('pointerdown',_0x4930c4=>{const _0x91411c=_0xc299a;if(!isAdmin)return;measureSecretProximity(_0x4930c4[_0x91411c(0x26c)],_0x4930c4[_0x91411c(0x271)]);});const testButton=document[_0xc299a(0x27d)](_0xc299a(0x262));testButton&&testButton[_0xc299a(0x212)]('click',function(){const _0x38803b=_0xc299a;if(!isAdmin)return;document['getElementById']('jsStatus')[_0x38803b(0x260)]='¡JAVASCRIPT\x20FUNCIONA\x20CORRECTAMENTE!';});window['addEventListener'](_0xc299a(0x285),function(_0x4d6fa1){const _0x1b1319=_0xc299a;if(!isAdmin)return;const _0x3e9394=document['getElementById'](_0x1b1319(0x277));_0x3e9394&&(_0x3e9394[_0x1b1319(0x260)]='ERROR:\x20'+_0x4d6fa1['message']);}),window[_0xc299a(0x1fc)]=show;

(function(){
  const originalShow = window.show;
  const secretPages = ['secret3','secret3Final'];

  window.show = function(id){
    if(
    id === 'updates' &&
    (
        typeof window.getProfileClassificationLevel !== 'function' ||
        window.getProfileClassificationLevel() < 2
    )
){
      if(typeof originalShow==='function') originalShow('class');
      return;
    }
    if(secretPages.includes(id)){
      document.querySelectorAll('.page').forEach(page=>page.classList.remove('active'));
      const target=document.getElementById(id);
      if(target) target.classList.add('active');
      document.body.classList.toggle('secret-mode',false);
      document.body.classList.toggle('secret2-mode',false);
      document.body.classList.toggle('secret3-mode',id==='secret3');
      document.body.classList.toggle('secret3-final-mode',id==='secret3Final');
      if(id==='secret3Final'){
        const message=document.getElementById('secret3FinalMessage');
        if(message) message.style.display='none';
        const returnButton=document.getElementById('secret3Return');
        if(returnButton) returnButton.style.display='none';
      }
      return;
    }
    document.body.classList.remove('secret3-mode','secret3-final-mode');
    if(typeof originalShow==='function') originalShow(id);

// Cargar documentos al entrar, tanto para usuarios normales como administradores.
if(id==='docs' && typeof loadDocs==='function'){
  loadDocs();
}

if(id==='updates') window.prepareUpdatesPage();
  };

  function level2Decoded(){return localStorage.getItem('level2Decoded')==='true';}
  function level2Unlocked(){return localStorage.getItem('level2Unlocked')==='true';}

  window.openLevel2Decode=function(){
    if(level2Decoded()){
      window.show('secret3');
      return;
    }
    const panel=document.getElementById('level2Decode');
    if(panel) panel.style.display='block';
  };

  window.submitLevel2Decode=function(){
    const first=(document.getElementById('base64Answer')?.value||'').trim().toLowerCase();
    const second=(document.getElementById('asciiAnswer')?.value||'').trim().toLowerCase();
    const message=document.getElementById('level2DecodeMessage');
    if(first==='celeste' && second==='octava'){
      localStorage.setItem('level2Decoded','true');
      message.className='secret3-message secret3-success';
      message.textContent='¡Decodificación correcta! La Clasificación 2 está disponible.';
      updateLevel2UI();
      setTimeout(()=>{const panel=document.getElementById('level2Decode');if(panel)panel.style.display='none';},900);
    }else{
      message.className='secret3-message secret3-denied';
      message.textContent='Decodificación incorrecta. Inténtalo de nuevo.';
    }
  };

  const updateSeenKey='archivoUpdatesSeen_v1';
  function getSeenUpdates(){
    try{return JSON.parse(localStorage.getItem(updateSeenKey)||'[]');}
    catch(error){return [];}
  }
  function markUpdateSeen(id){
    const seen=getSeenUpdates();
    if(!seen.includes(id)) seen.push(id);
    localStorage.setItem(updateSeenKey,JSON.stringify(seen));
  }
window.openUpdatesPage=function(){
  const level =
    typeof window.getProfileClassificationLevel === 'function'
      ? window.getProfileClassificationLevel()
      : 1;

  if(level < 2){
    window.show('class');
    return;
  }

  window.show('updates');
};
window.prepareUpdatesPage=function(){

  // Determinar el nivel actual del perfil.
  const level =
    typeof window.getProfileClassificationLevel === 'function'
      ? window.getProfileClassificationLevel()
      : 2;

  // Aplicar la temática correspondiente.
  const updatesPage = document.getElementById('updates');

  if (updatesPage) {
    updatesPage.classList.remove(
      'updates-theme-2',
      'updates-theme-3',
      'updates-theme-4',
      'updates-theme-5'
    );

    updatesPage.classList.add('updates-theme-' + level);
  }

  // Actualizar el nivel mostrado en pantalla.
  const accessLevel = document.getElementById('updatesAccessLevel');

  if (accessLevel) {
    accessLevel.textContent = 'NIVEL ' + level;
  }

  // Actualizar el encabezado.
  const kicker = document.getElementById('updatesKicker');

  if (kicker) {
    kicker.textContent =
      'CENTRO DE INFORMACIÓN / NIVEL ' +
      String(level).padStart(2, '0');
  }

  // Conservar la comprobación anterior.
  if (level < 2) return;

  const entries=[
    ...document.querySelectorAll('#updatesList .update-entry')
  ];

  const seen=getSeenUpdates();
  const pending=[];

  entries.forEach(entry=>{
    const id=entry.dataset.updateId;
    const speech=entry.querySelector('.update-speech');
    const unseen=!seen.includes(id);

    entry.classList.toggle('is-unseen',unseen);
    entry.classList.toggle('is-seen',!unseen);

    if(unseen){
      pending.push(entry);
      if(speech) speech.hidden=false;
    }else{
      if(speech) speech.hidden=true;
    }
  });

  const status=document.getElementById('updatesPending');

  if(status){
    status.textContent=pending.length
      ? pending.length+' NOVEDAD(ES) SIN VER'
      : 'TODO AL DÍA';
  }

  pending.forEach(entry=>{
    markUpdateSeen(entry.dataset.updateId);
  });

  if(pending.length && status){
    status.textContent='NOVEDADES MOSTRADAS';
  }
};
window.playUpdates67=function(){
  const status=document.getElementById('updatesAudioStatus');

  // Evita iniciar otra reproducción mientras suena.
  if(window.updates67Audio &&
     !window.updates67Audio.paused &&
     !window.updates67Audio.ended){
    return;
  }

  if(!window.updates67Audio){
    window.updates67Audio=new Audio('https://helloiamtheone.github.io/676767/67.mp3');
window.updates67Audio.preload='auto';
    window.updates67Audio.loop=false;
    window.updates67Audio.volume=0.35;
  }

  const audio=window.updates67Audio;
  audio.currentTime=0;

  if(status) status.textContent='Reproduciendo audio...';

  audio.play().then(()=>{
    audio.onended=()=>{
      if(status) status.textContent='Audio terminado.';
    };
    }).catch((error)=>{
    console.error('Error al reproducir 67.mp3:', error);

    if(status){
      status.textContent =
        'Error: ' + error.name + ' — ' + error.message;
    }
  });
};
  

  window.updateLevel2UI=function(){

    if (
        window.profileHistoryReady !== true ||
        typeof window.getProfileClassificationLevel !== 'function'
    ) {
        return;
    }

    const status=document.getElementById('level2Status');
    const updatesButton=document.getElementById('updatesEntryButton');
    const profileLevel =
    typeof window.getProfileClassificationLevel === 'function'
        ? window.getProfileClassificationLevel()
        : 1;

if (updatesButton) {
    updatesButton.style.display =
        profileLevel >= 2 ? 'inline-block' : 'none';
}
    if(!status)return;
      if(profileLevel >= 2 || level2Unlocked()){
      status.className='green';
      status.textContent='Desbloqueado';
      status.onclick=null;
      status.removeAttribute('onclick');
    }else if(level2Decoded()){
      status.className='level2-animated';
      status.textContent='???';
      status.onclick=()=>window.show('secret3');
    }else{
      status.className='red';
      status.textContent='Bloqueado';
      status.onclick=null;
    }
  };

  window.openSecret3Access=function(){
    const panel=document.getElementById('secret3Access');
    if(panel) panel.style.display='block';
  };

  window.submitSecret3Code=function(){
    const value=(document.getElementById('secret3Code')?.value||'').trim();
    const message=document.getElementById('secret3AccessMessage');
    const next=document.getElementById('secret3Next');
    message.style.display='block';
    if(value==='6710'){
      message.className='secret3-message secret3-success';
      message.textContent='Celeste; digo, ¡Felicidades! Has logrado descifrar y completar este secreto; pero te falta una última cosa...';
      next.style.display='block';
    }else{
      message.className='secret3-message secret3-denied';
      message.textContent='Acceso denegado | Nuevo Nivel de Clasificación bloqueado | Intentar de Nuevo.';
      next.style.display='none';
    }
  };

  window.submitSecret3Final=function(){
    const value=(document.getElementById('secret3FinalCode')?.value||'').trim();
    const message=document.getElementById('secret3FinalMessage');
    const returnButton=document.getElementById('secret3Return');
    if(value!=='101080')return;

if (typeof window.recordSecretUnlock === 'function') {
    window.recordSecretUnlock('secret3');
}

    const sentence='¡Felicidades! ¡Has logrado descifrar el último secreto del nivel 1! Ahora, puedes reclamar tu siguiente Nivel de Clasificación al tocar el botón de abajo.';
    message.replaceChildren();
    [...sentence].forEach((character,index)=>{
      const span=document.createElement('span');
      span.textContent=character;
      span.style.color=index%2===0?'#fff':'#87cefa';
      span.style.textShadow=index%2===0?'0 0 8px #fff':'0 0 8px #87cefa';
      message.appendChild(span);
    });
    message.style.display='block';
    returnButton.style.display='inline-block';
    localStorage.setItem('level2Unlocked','true');
    updateLevel2UI();
  };

  window.finishSecret3=function(){
    localStorage.setItem('level2Unlocked','true');
    updateLevel2UI();
    window.show('home');
  };

  // Sincroniza el acceso al Registro al cargar y al volver a la pestaña.
  updateLevel2UI();
  window.addEventListener('pageshow', updateLevel2UI);
  document.addEventListener('visibilitychange', function(){
    if (!document.hidden) updateLevel2UI();
  });
})();

async function restaurarDocumentoPrueba() {
  if (!db || !isAdmin) {
    alert('Acceso administrativo requerido.');
    return;
  }

  if (!confirm('¿Restaurar el documento de prueba?')) return;

  try {
    const { data, error } = await db.functions.invoke(
      'restore-document',
      {
        body: {
          backupRecordId: 'd21d19b8-ef89-4f5f-933b-e5b26cfa73eb'
        }
      }
    );

    if (error) throw error;

    if (!data || !data.success) {
      throw new Error(data?.error || 'Restauración no completada.');
    }

    alert('Documento restaurado correctamente.');
    console.log('Resultado:', data);

    await loadDocs();

  } catch (error) {
    console.error('Error restaurando documento:', error);
    alert('Error de restauración: ' + error.message);
  }
}

async function toggleBackupHistory() {
  if (!isAdmin || !db) {
    alert('Acceso administrativo requerido.');
    return;
  }

  const panel = document.getElementById('backupHistory');
  const list = document.getElementById('backupHistoryList');

  if (panel.style.display === 'block') {
    panel.style.display = 'none';
    return;
  }

  panel.style.display = 'block';
  list.textContent = 'Consultando historial...';

  try {
    const { data, error } = await db.auth.getSession();

    if (error) throw error;

    const session = data?.session;

    if (!session || session.user.id !== ADMIN_UID) {
      throw new Error('Sesión administrativa no válida.');
    }

    const response = await fetch(
      SUPABASE_URL + '/functions/v1/dynamic-handler',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SUPABASE_KEY,
          'Authorization': 'Bearer ' + session.access_token
        },
        body: JSON.stringify({
          action: 'getBackupHistory'
        })
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.error || 'No se pudo consultar el historial.'
      );
    }

    list.replaceChildren();

    if (!result.history.length) {
      list.textContent = 'Todavía no hay respaldos registrados.';
      return;
    }

    result.history.forEach(backup => {
      const card = document.createElement('div');
      card.className = 'card';

      const name = document.createElement('h3');
      name.textContent = backup.document_name || 'Documento sin nombre';

      const date = document.createElement('p');
      date.textContent = 'Fecha: ' +
        new Date(backup.created_at).toLocaleString();

      const id = document.createElement('small');
      id.textContent = 'ID original: ' +
        backup.original_document_id;

      card.append(name, date, id);

const restoreButton = document.createElement('button');
restoreButton.className = 'blue';
restoreButton.textContent = 'RESTAURAR RESPALDO';
restoreButton.onclick = () => {
  restaurarRespaldo(backup.id, backup.document_name);
};

card.appendChild(restoreButton);

const deleteButton = document.createElement('button');
deleteButton.className = 'blue';
deleteButton.textContent = 'ELIMINAR RESPALDO';
deleteButton.onclick = () => {
  eliminarRespaldo(backup.id, backup.document_name);
};

card.appendChild(deleteButton);
list.appendChild(card);
    });

  } catch (error) {
    console.error('Error consultando historial:', error);
    list.textContent = 'ERROR: ' + error.message;
  }
}

window.toggleBackupHistory = toggleBackupHistory;

async function crearRespaldoGeneral() {
  if (!isAdmin || !db) {
    alert('Acceso administrativo requerido.');
    return;
  }

  const status = document.getElementById('generalBackupStatus');

  if (!confirm(
    '¿Crear respaldos de TODOS los documentos registrados?\n\n' +
    'El proceso se realizará uno por uno.'
  )) return;

  const button = document.querySelector(
    'button[onclick="window.crearRespaldoGeneral()"]'
  );

  button.disabled = true;
  status.textContent = 'Preparando respaldos...';

  const resultados = {
    exitosos: [],
    omitidos: [],
    errores: []
  };

  try {
    const { data: sessionData, error: sessionError } =
      await db.auth.getSession();

    if (sessionError) throw sessionError;

    const session = sessionData?.session;

    if (!session || session.user.id !== ADMIN_UID) {
      throw new Error('Sesión administrativa no válida.');
    }

    const { data: documents, error } = await db
      .from('documents')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) throw error;

    if (!documents || documents.length === 0) {
      status.textContent = 'No hay documentos para respaldar.';
      return;
    }

    for (let i = 0; i < documents.length; i++) {
      const doc = documents[i];

      status.textContent =
        'Respaldando ' + (i + 1) + ' de ' +
        documents.length + ': ' + doc.name;

      try {
        let response = await fetch(
          SUPABASE_URL + '/functions/v1/dynamic-handler',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'apikey': SUPABASE_KEY,
              'Authorization': 'Bearer ' + session.access_token
            },
            body: JSON.stringify({
              documentId: doc.id,
              confirmDuplicate: false
            })
          }
        );

        let result = await response.json();

        if (result.confirmationRequired) {
          const confirmed = confirm(
            '"' + doc.name + '" ya tiene ' +
            result.existingCount +
            ' copia(s).\n\n¿Crear otra copia?'
          );

          if (!confirmed) {
            resultados.omitidos.push(doc.name);
            continue;
          }

          response = await fetch(
            SUPABASE_URL + '/functions/v1/dynamic-handler',
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'apikey': SUPABASE_KEY,
                'Authorization': 'Bearer ' + session.access_token
              },
              body: JSON.stringify({
                documentId: doc.id,
                confirmDuplicate: true
              })
            }
          );

          result = await response.json();
        }

        if (!response.ok || !result.success) {
          throw new Error(
            result.error || result.message || 'Respaldo fallido.'
          );
        }

        resultados.exitosos.push(doc.name);

      } catch (error) {
        console.error('Error respaldando ' + doc.name, error);
        resultados.errores.push(
          doc.name + ': ' + error.message
        );
      }
    }

    status.textContent =
      'Proceso terminado. Correctos: ' +
      resultados.exitosos.length +
      ' | Omitidos: ' + resultados.omitidos.length +
      ' | Errores: ' + resultados.errores.length;

    alert(
      'RESPALDO GENERAL TERMINADO\n\n' +
      'Correctos: ' + resultados.exitosos.length +
      '\nOmitidos: ' + resultados.omitidos.length +
      '\nErrores: ' + resultados.errores.length
    );

    console.log('Resultados del respaldo general:', resultados);

    await loadDocs();

  } catch (error) {
    console.error('Error en respaldo general:', error);
    status.textContent = 'ERROR: ' + error.message;

  } finally {
    button.disabled = false;
  }
}

window.crearRespaldoGeneral = crearRespaldoGeneral;

async function restaurarRespaldo(backupRecordId, documentName) {
  if (!isAdmin || !db) {
    alert('Acceso administrativo requerido.');
    return;
  }

  if (!confirm(
    '¿Deseas restaurar el respaldo de "' + documentName + '"?'
  )) return;

  try {
    let { data, error } = await db.functions.invoke(
      'restore-document',
      {
        body: {
          backupRecordId: backupRecordId
        }
      }
    );

    if (error) throw error;

    if (data?.confirmationRequired) {
      const confirmed = confirm(
        'El documento "' + data.documentName +
        '" todavía existe.\n\n' +
        '¿Deseas reemplazar sus archivos actuales con los del respaldo?'
      );

      if (!confirmed) return;

      ({ data, error } = await db.functions.invoke(
        'restore-document',
        {
          body: {
            backupRecordId: backupRecordId,
            confirmReplace: true
          }
        }
      ));

      if (error) throw error;
    }

    if (!data?.success) {
      throw new Error(
        data?.error || 'No se pudo completar la restauración.'
      );
    }

    alert(data.message);
    await loadDocs();

  } catch (error) {
    console.error('Error restaurando respaldo:', error);
    alert('ERROR: ' + error.message);
  }
}

window.restaurarRespaldo = restaurarRespaldo;

async function eliminarRespaldo(backupRecordId, documentName) {
  if (!isAdmin || !db) {
    alert('Acceso administrativo requerido.');
    return;
  }

  const confirmed = confirm(
    '¿Estás seguro de que deseas eliminar el respaldo de "' +
    documentName +
    '"?\n\nEsta acción no eliminará el documento original.'
  );

  if (!confirmed) return;

  try {
    const { data, error } = await db.functions.invoke(
      'dynamic-handler',
      {
        body: {
          action: 'deleteBackup',
          backupRecordId: backupRecordId
        }
      }
    );

    if (error) throw error;

    if (!data?.success) {
      throw new Error(
        data?.error || 'No se pudo eliminar el respaldo.'
      );
    }

    alert(data.message);

    const panel = document.getElementById('backupHistory');
    panel.style.display = 'none';
    await toggleBackupHistory();

  } catch (error) {
    console.error('Error eliminando respaldo:', error);
    alert('ERROR: ' + error.message);
  }
}

window.eliminarRespaldo = eliminarRespaldo;

window.testGithubConsole = async function () {
    const result = document.getElementById("githubConsoleTestResult");

    result.textContent = "Comprobando conexión...";

    try {
        const { data, error } = await db.functions.invoke(
            "github-console",
            {
                body: {
                    action: "list",
                    path: ""
                }
            }
        );

        if (error) throw error;

        result.textContent = JSON.stringify(data, null, 2);

    } catch (error) {
        result.textContent = "ERROR: " + error.message;
    }
};

window.testGithubRead = async function () {
    const result = document.getElementById("githubConsoleTestResult");
    result.textContent = "Leyendo archivo...";

    try {
        const { data, error } = await db.functions.invoke(
            "github-console",
            { body: { action: "read", path: "package.json" } }
        );

        if (error) throw error;

        result.textContent = data.success
            ? data.content
            : JSON.stringify(data, null, 2);

    } catch (error) {
        result.textContent = "ERROR: " + error.message;
    }
};



window.testGithubWrite = async function () {
    const result = document.getElementById("githubConsoleTestResult");

    result.textContent = "Preparando actualización...";

    try {
        // 1. Obtener la sesión administrativa.
        const { data: sessionData, error: sessionError } =
            await db.auth.getSession();

        if (sessionError) throw sessionError;

        const session = sessionData?.session;

        if (!session || session.user.id !== ADMIN_UID) {
            throw new Error("Sesión administrativa no válida.");
        }

        const headers = {
            "Content-Type": "application/json",
            "apikey": SUPABASE_KEY,
            "Authorization": "Bearer " + session.access_token
        };

        const endpoint =
            SUPABASE_URL + "/functions/v1/github-console";

        // 2. Leer el archivo y obtener su SHA.
        const readResponse = await fetch(endpoint, {
            method: "POST",
            headers,
            body: JSON.stringify({
                action: "read",
                path: "github-console-test.txt"
            })
        });

        const readText = await readResponse.text();

        if (!readResponse.ok) {
            throw new Error(
                "ERROR AL LEER. HTTP " +
                readResponse.status +
                "\n" + readText
            );
        }

        const readData = JSON.parse(readText);

        if (!readData.success || !readData.sha) {
            throw new Error(
                readData.error || "No se pudo obtener el SHA."
            );
        }

        // 3. Actualizar el archivo con confirmación.
        const writeResponse = await fetch(endpoint, {
            method: "POST",
            headers,
            body: JSON.stringify({
                action: "write",
                confirmed: true,
                path: "github-console-test.txt",
                sha: readData.sha,
                content:
                    "ARCHIVO DE PRUEBA\n" +
                    "GitHub Console: escritura y actualización confirmadas."
            })
        });

        const writeText = await writeResponse.text();

        result.textContent =
            "ESTADO HTTP: " + writeResponse.status +
            "\nRESPUESTA DEL SERVIDOR:\n" + writeText;

    } catch (error) {
        result.textContent = "ERROR: " + error.message;
    }
};



window.testGithubDelete = async function () {
    const result = document.getElementById("githubConsoleTestResult");

    result.textContent = "Comprobando protección de eliminación...";

    try {
        const { data: sessionData, error: sessionError } =
            await db.auth.getSession();

        if (sessionError) throw sessionError;

        const session = sessionData?.session;

        if (!session || session.user.id !== ADMIN_UID) {
            throw new Error("Sesión administrativa no válida.");
        }

        const response = await fetch(
            SUPABASE_URL + "/functions/v1/github-console",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "apikey": SUPABASE_KEY,
                    "Authorization": "Bearer " + session.access_token
                },
                body: JSON.stringify({
                    action: "delete",
                    path: "github-console-test.txt"
                })
            }
        );

        const responseText = await response.text();

        result.textContent =
            "ESTADO HTTP: " + response.status +
            "\nRESPUESTA DEL SERVIDOR:\n" + responseText;

    } catch (error) {
        result.textContent = "ERROR: " + error.message;
    }
};



// ========================================
// CODE - CONTROL DE INTERFAZ
// ========================================

window.toggleGithubConsoleMenu = function () {
    if (!isAdmin) return;

    const menu = document.getElementById("githubConsoleMenu");

    if (!menu) return;

    const opening = menu.style.display === "none";

    menu.style.display = opening ? "block" : "none";

    if (!opening) return;

    const microCracks = document.querySelectorAll(
        "#githubConsoleCracks > g:nth-of-type(3) > g > path"
    );

    microCracks.forEach(path => {
        path.style.animation = "none";
    });

    requestAnimationFrame(() => {
        microCracks.forEach(path => {
            path.style.animation = "";
        });
    });
};

window.openGithubConsoleWindow = function () {
    if (!isAdmin) return;

    const menu = document.getElementById("githubConsoleMenu");
    const windowPanel = document.getElementById("githubConsoleWindow");

    if (!menu || !windowPanel) return;

    menu.style.display = "none";
    windowPanel.style.display = "flex";
};

window.closeGithubConsoleWindow = function () {
    const windowPanel = document.getElementById("githubConsoleWindow");

    if (!windowPanel) return;

    windowPanel.style.display = "none";
};



// ========================================
// CODE - EXPLORADOR DE ARCHIVOS
// ========================================

let githubConsoleCurrentPath = "";

window.loadGithubConsoleFiles = async function (path = "") {
    if (!isAdmin) return;

    const fileList = document.getElementById("githubConsoleFileList");
    const status = document.getElementById("githubConsoleStatus");

    if (!fileList || !status) return;

    githubConsoleCurrentPath = path;

    fileList.textContent = "Consultando repositorio...";
    status.textContent = "Conectando con GitHub...";

    try {
        const { data, error } = await db.functions.invoke(
            "github-console",
            {
                body: {
                    action: "list",
                    path: path
                }
            }
        );

        if (
    !data ||
    data.success !== true ||
    !Array.isArray(data.files)
) {
    throw new Error(
        data?.error || "La respuesta del servidor no contiene una lista válida."
    );
}

        fileList.replaceChildren();

        // Botón para regresar a la carpeta anterior.
        if (path !== "") {
            const backButton = document.createElement("button");
            backButton.type = "button";
            backButton.textContent = "↰ ..";
            backButton.onclick = function () {
                const parentPath = path.split("/").slice(0, -1).join("/");
                window.loadGithubConsoleFiles(parentPath);
            };

            fileList.appendChild(backButton);
        }

        if (data.files.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.textContent = "Esta carpeta está vacía.";
            fileList.appendChild(emptyMessage);
        }

        data.files.forEach(function (file) {
            const fileButton = document.createElement("button");
            fileButton.type = "button";

            if (file.type === "dir") {
                fileButton.textContent = "📁 " + file.name;

                fileButton.onclick = function () {
                    window.loadGithubConsoleFiles(file.path);
                };
            } else {
                fileButton.textContent = "📄 " + file.name;

                fileButton.onclick = function () {
                    window.readGithubConsoleFile(file.path);
                };
            }

            fileList.appendChild(fileButton);
        });

        status.textContent =
            "Directorio cargado: /" + (path || "");

    } catch (error) {
        fileList.textContent = "No se pudo cargar el directorio.";

        status.textContent =
            "ERROR: " + (error.message || "Error desconocido");

    }
};



// ========================================
// CODE - LECTOR DE ARCHIVOS
// ========================================

let githubConsoleSelectedPath = "";
let githubConsoleSelectedSha = "";

window.readGithubConsoleFile = async function (path) {
    if (!isAdmin) return;

    const editor = document.getElementById("githubConsoleEditor");
    const selectedFile = document.getElementById("githubConsoleSelectedFile");
    const status = document.getElementById("githubConsoleStatus");

    if (!editor || !selectedFile || !status) return;

    selectedFile.textContent = "Abriendo: " + path;
    status.textContent = "Solicitando contenido a GitHub...";

    try {
        const { data, error } = await db.functions.invoke(
            "github-console",
            {
                body: {
                    action: "read",
                    path: path
                }
            }
        );

        if (
    !data ||
    data.success !== true ||
    typeof data.content !== "string" ||
    !data.sha
) {
    throw new Error(
        data?.error || "GitHub no devolvió el contenido y SHA del archivo."
    );
}

        editor.value = data.content;
        githubConsoleSelectedPath = path;
        githubConsoleSelectedSha = data.sha;

        selectedFile.textContent = "ARCHIVO: " + path;
        status.textContent = "Archivo cargado correctamente.";

    } catch (error) {
        selectedFile.textContent = "No se pudo abrir el archivo.";

        status.textContent =
            "ERROR: " + (error.message || "Error desconocido");
    }
};



// ========================================
// CODE - GUARDAR ARCHIVOS
// ========================================

window.saveGithubConsoleFile = async function () {
    if (!isAdmin) return;

    const editor = document.getElementById("githubConsoleEditor");
    const status = document.getElementById("githubConsoleStatus");

    if (!editor || !status) return;

    if (!githubConsoleSelectedPath) {
        status.textContent = "ERROR: No hay ningún archivo seleccionado.";
        return;
    }

    const path = githubConsoleSelectedPath;
    const content = editor.value;

    const operation = githubConsoleSelectedSha
        ? "actualizar"
        : "crear";

    const confirmed = window.confirm(
        "CONFIRMAR OPERACIÓN\n\n" +
        "Acción: " + operation.toUpperCase() + "\n" +
        "Archivo: " + path + "\n\n" +
        "¿Deseas continuar?"
    );

    if (!confirmed) {
        status.textContent = "Operación cancelada.";
        return;
    }

    status.textContent = "Enviando cambios a GitHub...";

    try {
        const body = {
            action: "write",
            path: path,
            content: content,
            confirmed: true
        };

        if (githubConsoleSelectedSha) {
            body.sha = githubConsoleSelectedSha;
        }

        const { data, error } = await db.functions.invoke(
            "github-console",
            { body }
        );

        if (!data || data.success !== true) {
    throw new Error(
        data?.error || "GitHub no confirmó la operación."
    );
}

        if (data.content && data.content.sha) {
            githubConsoleSelectedSha = data.content.sha;
        } else if (data.sha) {
            githubConsoleSelectedSha = data.sha;
        } else {
            // Recuperar el SHA actualizado mediante una lectura.
            const refreshed = await db.functions.invoke(
                "github-console",
                {
                    body: {
                        action: "read",
                        path: path
                    }
                }
            );

            if (refreshed.error) throw refreshed.error;

            if (!refreshed.data?.sha) {
                throw new Error("No se pudo recuperar el SHA actualizado.");
            }

            githubConsoleSelectedSha = refreshed.data.sha;
        }

        status.textContent = "Cambios guardados correctamente.";

        await window.loadGithubConsoleFiles(
            githubConsoleCurrentPath
        );

    } catch (error) {
        status.textContent =
            "ERROR AL GUARDAR: " +
            (error.message || "Error desconocido");
    }
};



// ========================================
// CODE - ELIMINAR ARCHIVOS
// ========================================

window.deleteGithubConsoleFile = async function () {
    if (!isAdmin) return;

    const editor = document.getElementById("githubConsoleEditor");
    const selectedFile = document.getElementById("githubConsoleSelectedFile");
    const status = document.getElementById("githubConsoleStatus");

    if (!editor || !selectedFile || !status) return;

    if (!githubConsoleSelectedPath) {
        status.textContent = "ERROR: No hay ningún archivo seleccionado.";
        return;
    }

    const path = githubConsoleSelectedPath;

    const confirmed = window.confirm(
        "CONFIRMAR ELIMINACIÓN\n\n" +
        "Archivo: " + path + "\n\n" +
        "Esta acción eliminará el archivo del repositorio.\n" +
        "¿Estás seguro de que deseas continuar?"
    );

    if (!confirmed) {
        status.textContent = "Eliminación cancelada.";
        return;
    }

    status.textContent = "Preparando eliminación...";

    try {
        let sha = githubConsoleSelectedSha;

        // Recuperar el SHA si todavía no está disponible.
        if (!sha) {
            const readResult = await db.functions.invoke(
                "github-console",
                {
                    body: {
                        action: "read",
                        path: path
                    }
                }
            );

            if (readResult.error) throw readResult.error;

            sha = readResult.data?.sha;

            if (!sha) {
                throw new Error("No se pudo obtener el SHA del archivo.");
            }
        }

        status.textContent = "Enviando solicitud de eliminación...";

        const { data, error } = await db.functions.invoke(
            "github-console",
            {
                body: {
                    action: "delete",
                    path: path,
                    sha: sha,
                    confirmed: true
                }
            }
        );

        if (!data || data.success !== true) {
    throw new Error(
        data?.error || "GitHub no confirmó la operación."
    );
}

        githubConsoleSelectedPath = "";
        githubConsoleSelectedSha = "";

        editor.value = "";
        selectedFile.textContent = "Ningún archivo seleccionado.";

        status.textContent = "Archivo eliminado correctamente.";

        await window.loadGithubConsoleFiles(
            githubConsoleCurrentPath
        );

    } catch (error) {
        status.textContent =
            "ERROR AL ELIMINAR: " +
            (error.message || "Error desconocido");
    }
};



// ========================================
// CODE - APERTURA DE CONSOLA INDEPENDIENTE
// ========================================

window.openGithubConsolePage = function () {
    if (!isAdmin) return;

    const menu = document.getElementById("githubConsoleMenu");
    const floatingWindow = document.getElementById("githubConsoleWindow");
    const consolePage = document.getElementById("githubConsolePage");

    const secretDetector = document.getElementById("secretDetector");
    const jsTestPanel = document.getElementById("jsTestPanel");

    if (!menu || !floatingWindow || !consolePage) return;

    menu.style.display = "none";
    floatingWindow.style.display = "none";

    if (secretDetector) secretDetector.style.display = "none";
    if (jsTestPanel) jsTestPanel.style.display = "none";

    consolePage.style.display = "flex";

    window.loadGithubConsolePageFiles();
};


// ========================================
// CODE - EXPLORADOR DE CONSOLA
// ========================================

let githubConsolePageCurrentPath = "";

window.loadGithubConsolePageFiles = async function (path = "") {
    if (!isAdmin) return;

    const fileList = document.getElementById(
        "githubConsolePageFileList"
    );

    const status = document.getElementById(
        "githubConsolePageStatus"
    );

    if (!fileList || !status) return;

    githubConsolePageCurrentPath = path;

    fileList.textContent = "Consultando repositorio...";
    status.textContent = "CONECTANDO CON GITHUB...";

    try {
        const { data, error } = await db.functions.invoke(
            "github-console",
            {
                body: {
                    action: "list",
                    path: path
                }
            }
        );

        if (error) throw error;

        if (
            !data ||
            data.success !== true ||
            !Array.isArray(data.files)
        ) {
            throw new Error(
                data?.error || "No se recibió una lista válida."
            );
        }

        fileList.replaceChildren();

        if (path !== "") {
            const backButton = document.createElement("button");

            backButton.type = "button";
            backButton.textContent = "↰ ..";

            backButton.onclick = function () {
                const parentPath = path
                    .split("/")
                    .slice(0, -1)
                    .join("/");

                window.loadGithubConsolePageFiles(parentPath);
            };

            fileList.appendChild(backButton);
        }

        if (data.files.length === 0) {
            const emptyMessage = document.createElement("p");

            emptyMessage.textContent = "Esta carpeta está vacía.";

            fileList.appendChild(emptyMessage);
        }

        data.files.forEach(function (file) {
            const fileButton = document.createElement("button");

            fileButton.type = "button";

            if (file.type === "dir") {
                fileButton.textContent = "📁 " + file.name;

                fileButton.onclick = function () {
                    window.loadGithubConsolePageFiles(file.path);
                };
            } else {
                fileButton.textContent = "📄 " + file.name;

                fileButton.onclick = function () {
                    window.readGithubConsolePageFile(file.path);
                };
            }

            fileList.appendChild(fileButton);
        });

        status.textContent =
            "DIRECTORIO CARGADO: /" + path;

    } catch (error) {
        fileList.textContent = "No se pudo cargar el directorio.";

        status.textContent =
            "ERROR: " + (error.message || "Error desconocido");
    }
};



// ========================================
// CODE - LECTOR DE CONSOLA
// ========================================

let githubConsolePageSelectedPath = "";
let githubConsolePageSelectedSha = "";
let githubConsoleOpenTabs = [];
let githubConsoleActiveTab = "";


window.readGithubConsolePageFile = async function (path) {
    if (!isAdmin) return;

    const editor = document.getElementById(
        "githubConsolePageTextarea"
    );

    const selectedFile = document.getElementById(
        "githubConsolePageSelectedFile"
    );

    const status = document.getElementById(
        "githubConsolePageStatus"
    );

    if (!editor || !selectedFile || !status) return;

    // Comprobar si el archivo ya tiene una pestaña abierta.
    const existingTab = githubConsoleOpenTabs.find(
        function (item) {
            return item.path === path;
        }
    );

    // Si ya existe, activarla sin volver a leer desde GitHub.
    if (existingTab) {
        window.activateGithubConsoleTab(path);

        status.textContent =
            "PESTAÑA EXISTENTE ACTIVADA. CAMBIOS CONSERVADOS.";

        return;
    }

    selectedFile.textContent = "ABRIENDO: " + path;
    status.textContent = "LEYENDO ARCHIVO...";

    try {
        const { data, error } = await db.functions.invoke(
            "github-console",
            {
                body: {
                    action: "read",
                    path: path
                }
            }
        );

        if (error) throw error;

        if (
            !data ||
            data.success !== true ||
            typeof data.content !== "string" ||
            !data.sha
        ) {
            throw new Error(
                data?.error ||
                "No se pudo obtener el contenido del archivo."
            );
        }

        const tab = {
            path: path,
            name: path.split("/").pop(),
            content: data.content,
            savedContent: data.content,
            sha: data.sha,
            dirty: false
        };

        githubConsoleOpenTabs.push(tab);

        window.activateGithubConsoleTab(path);

        if (
            typeof window.diagnoseGithubConsoleTabs === "function"
        ) {
            window.diagnoseGithubConsoleTabs();
        }

        console.log(
            "PESTAÑA ACTIVADA:",
            path,
            githubConsoleOpenTabs
        );

        status.textContent =
            "ARCHIVO CARGADO CORRECTAMENTE.";

    } catch (error) {
        selectedFile.textContent =
            "ERROR AL ABRIR ARCHIVO.";

        status.textContent =
            "ERROR: " +
            (error.message || "Error desconocido");
    }
};

             

// ========================================
// CODE - GUARDAR DESDE CONSOLA
// ========================================


window.saveGithubConsolePageFile = async function () {
    if (!isAdmin) return;

    const editor = document.getElementById(
        "githubConsolePageTextarea"
    );

    const status = document.getElementById(
        "githubConsolePageStatus"
    );

    if (!editor || !status) return;

    if (!githubConsolePageSelectedPath) {
        status.textContent =
            "ERROR: NO HAY NINGÚN ARCHIVO SELECCIONADO.";
        return;
    }

    const path = githubConsolePageSelectedPath;
    const content = editor.value;

    const confirmed = window.confirm(
        "CONFIRMAR OPERACIÓN\n\n" +
        "ACCIÓN: ACTUALIZAR\n" +
        "ARCHIVO: " + path + "\n\n" +
        "¿Deseas guardar los cambios en GitHub?"
    );

    if (!confirmed) {
        status.textContent = "OPERACIÓN CANCELADA.";
        return;
    }

    status.textContent = "ENVIANDO CAMBIOS A GITHUB...";

    try {
        const { data, error } = await db.functions.invoke(
            "github-console",
            {
                body: {
                    action: "write",
                    path: path,
                    content: content,
                    sha: githubConsolePageSelectedSha,
                    confirmed: true
                }
            }
        );

        if (error) throw error;

        if (!data || data.success !== true || !data.sha) {
            throw new Error(
                data?.error || "GitHub no confirmó el guardado."
            );
        }

        const tab = githubConsoleOpenTabs.find(
            function (item) {
                return item.path === path;
            }
        );

        if (tab) {
            tab.savedContent = content;
            tab.sha = data.sha;

            // Conservar cualquier edición realizada
            // mientras se procesaba el guardado.
            if (
                githubConsolePageSelectedPath === path
            ) {
                tab.content = editor.value;
            }

            tab.dirty =
                tab.content !== tab.savedContent;
        }

        if (githubConsolePageSelectedPath === path) {
            githubConsolePageSelectedSha = data.sha;
        }

        window.renderGithubConsoleTabs();

        status.textContent =
            tab && tab.dirty
                ? "GUARDADO COMPLETADO. HAY CAMBIOS POSTERIORES PENDIENTES."
                : "CAMBIOS GUARDADOS CORRECTAMENTE.";

        await window.loadGithubConsolePageFiles(
            githubConsolePageCurrentPath
        );

    } catch (error) {
        status.textContent =
            "ERROR AL GUARDAR: " +
            (error.message || "Error desconocido");
    }
}; 



// ========================================
// CODE - ELIMINAR DESDE CONSOLA
// ========================================

window.deleteGithubConsolePageFile = async function () {
    if (!isAdmin) return;

    const editor = document.getElementById(
        "githubConsolePageTextarea"
    );

    const selectedFile = document.getElementById(
        "githubConsolePageSelectedFile"
    );

    const status = document.getElementById(
        "githubConsolePageStatus"
    );

    if (!editor || !selectedFile || !status) return;

    if (!githubConsolePageSelectedPath) {
        status.textContent =
            "ERROR: NO HAY NINGÚN ARCHIVO SELECCIONADO.";
        return;
    }

    const path = githubConsolePageSelectedPath;

    const confirmed = window.confirm(
        "CONFIRMAR ELIMINACIÓN\n\n" +
        "ARCHIVO: " + path + "\n\n" +
        "Esta acción eliminará el archivo del repositorio.\n\n" +
        "¿Deseas continuar?"
    );

    if (!confirmed) {
        status.textContent = "ELIMINACIÓN CANCELADA.";
        return;
    }

    status.textContent = "PREPARANDO ELIMINACIÓN...";

    try {
        let sha = githubConsolePageSelectedSha;

        if (!sha) {
            const readResult = await db.functions.invoke(
                "github-console",
                {
                    body: {
                        action: "read",
                        path: path
                    }
                }
            );

            if (readResult.error) throw readResult.error;

            if (
                !readResult.data ||
                readResult.data.success !== true ||
                !readResult.data.sha
            ) {
                throw new Error("No se pudo obtener el SHA del archivo.");
            }

            sha = readResult.data.sha;
        }

        const { data, error } = await db.functions.invoke(
            "github-console",
            {
                body: {
                    action: "delete",
                    path: path,
                    sha: sha,
                    confirmed: true
                }
            }
        );

        if (error) throw error;

        if (!data || data.success !== true) {
            throw new Error(
                data?.error || "GitHub no confirmó la eliminación."
            );
        }

        window.closeGithubConsoleTab(path, true);

        status.textContent = "ARCHIVO ELIMINADO CORRECTAMENTE.";

        await window.loadGithubConsolePageFiles(
            githubConsolePageCurrentPath
        );

    } catch (error) {
        status.textContent =
            "ERROR AL ELIMINAR: " +
            (error.message || "Error desconocido");
    }
};


// ========================================
// CODE - CIERRE DE CONSOLA INDEPENDIENTE
// ========================================

window.closeGithubConsolePage = function () {
    const consolePage = document.getElementById("githubConsolePage");

    if (!consolePage) return;

    consolePage.style.display = "none";

    if (isAdmin && typeof updateAdmin === "function") {
        updateAdmin();
    }
};



// ========================================
// CODE - SISTEMA DE PESTAÑAS
// ========================================


// CODE - ACTIVAR PESTAÑAS

window.activateGithubConsoleTab = function (path) {
    const editor = document.getElementById(
        "githubConsolePageTextarea"
    );

    const selectedFile = document.getElementById(
        "githubConsolePageSelectedFile"
    );

    const currentTab = githubConsoleOpenTabs.find(
        function (tab) {
            return tab.path === githubConsoleActiveTab;
        }
    );

    if (currentTab && editor) {
        currentTab.content = editor.value;
        currentTab.dirty =
            editor.value !== currentTab.savedContent;
    }

    const targetTab = githubConsoleOpenTabs.find(
        function (tab) {
            return tab.path === path;
        }
    );

    if (!targetTab) return;

    githubConsoleActiveTab = targetTab.path;
    githubConsolePageSelectedPath = targetTab.path;
    githubConsolePageSelectedSha = targetTab.sha;

if (editor) {
    editor.value = targetTab.content;

    // Evitar que el cambio de pestaña
    // se interprete como una edición del usuario.
    targetTab.dirty =
        editor.value !== targetTab.savedContent;
}

    if (selectedFile) {
        selectedFile.textContent =
            "ARCHIVO: " + targetTab.path;
    }

    window.renderGithubConsoleTabs();
};

window.renderGithubConsoleTabs = function () {
    const container = document.getElementById(
        "githubConsolePageTabs"
    );

    if (!container) return;

    container.replaceChildren();

    if (githubConsoleOpenTabs.length === 0) {
        const empty = document.createElement("span");

        empty.className = "github-console-empty-tabs";
        empty.textContent = "NINGÚN ARCHIVO ABIERTO";

        container.appendChild(empty);
        return;
    }

    githubConsoleOpenTabs.forEach(function (tab) {
        const button = document.createElement("button");

        button.type = "button";
        button.className =
            tab.path === githubConsoleActiveTab
                ? "github-console-tab active"
                : "github-console-tab";

        const name = document.createElement("span");
        name.textContent = tab.name;
        button.appendChild(name);

        if (tab.dirty) {
            const warning = document.createElement("span");

            warning.className = "github-console-tab-warning";
            warning.textContent = "!";
            warning.title = "CAMBIOS SIN GUARDAR";

            button.appendChild(warning);
        }

        const closeButton = document.createElement("span");

        closeButton.textContent = "×";
        closeButton.className = "github-console-tab-close";

        closeButton.onclick = function (event) {
            event.stopPropagation();
            window.closeGithubConsoleTab(tab.path);
        };

        button.appendChild(closeButton);

        button.onclick = function () {
            window.activateGithubConsoleTab(tab.path);
        };

        container.appendChild(button);
    });
};



// CODE - DETECTOR DE CAMBIOS SIN GUARDAR

const githubConsoleEditor = document.getElementById(
    "githubConsolePageTextarea"
);

if (githubConsoleEditor) {
    githubConsoleEditor.addEventListener("input", function () {
        const activeTab = githubConsoleOpenTabs.find(
            function (tab) {
                return tab.path === githubConsoleActiveTab;
            }
        );

        if (!activeTab) return;

        activeTab.dirty =
            githubConsoleEditor.value !== activeTab.savedContent;

        activeTab.content = githubConsoleEditor.value;

        window.renderGithubConsoleTabs();
    });
}

// CODE - CERRAR PESTAÑAS

window.closeGithubConsoleTab = function (path, force) {
    const editor = document.getElementById(
        "githubConsolePageTextarea"
    );

    const selectedFile = document.getElementById(
        "githubConsolePageSelectedFile"
    );

    const index = githubConsoleOpenTabs.findIndex(
        function (tab) {
            return tab.path === path;
        }
    );

    if (index === -1) return;

    const tab = githubConsoleOpenTabs[index];

    if (tab.path === githubConsoleActiveTab && editor) {
        tab.content = editor.value;
        tab.dirty =
            editor.value !== tab.savedContent;
    }

    if (tab.dirty && !force) {
        const confirmed = window.confirm(
            "ESTE ARCHIVO TIENE CAMBIOS SIN GUARDAR. " +
            "¿DESEAS CERRAR LA PESTAÑA Y DESCARTARLOS?"
        );

        if (!confirmed) return;
    }

    const wasActive =
        tab.path === githubConsoleActiveTab;

    githubConsoleOpenTabs.splice(index, 1);

    if (wasActive) {
        githubConsoleActiveTab = "";

        if (githubConsoleOpenTabs.length > 0) {
            const nextIndex = Math.min(
                index,
                githubConsoleOpenTabs.length - 1
            );

            window.activateGithubConsoleTab(
                githubConsoleOpenTabs[nextIndex].path
            );
        } else {
            githubConsolePageSelectedPath = "";
            githubConsolePageSelectedSha = "";

            if (editor) {
                editor.value = "";
            }

            if (selectedFile) {
                selectedFile.textContent =
                    "NINGÚN ARCHIVO SELECCIONADO.";
            }

            window.renderGithubConsoleTabs();
        }
    } else {
        window.renderGithubConsoleTabs();
    }
};


// ========================================
// CODE - DIAGNÓSTICO DE PESTAÑAS
// ========================================

window.diagnoseGithubConsoleTabs = function () {
    const diagnostic = document.getElementById(
        "githubConsoleTabDiagnostic"
    );

    const container = document.getElementById(
        "githubConsolePageTabs"
    );

    if (!diagnostic) return;

    diagnostic.style.display = "block";

    diagnostic.textContent =
        "PESTAÑAS REGISTRADAS: " +
        githubConsoleOpenTabs.length +
        " | ARCHIVO ACTIVO: " +
        (githubConsoleActiveTab || "NINGUNO") +
        " | CONTENEDOR: " +
        (container ? "ENCONTRADO" : "NO ENCONTRADO") +
        " | RENDER: " +
        (typeof window.renderGithubConsoleTabs);
};


async function saveRecoveredAdminPassword() {
  const password = document.getElementById('newAdminPassword').value;
  const confirmation = document.getElementById('confirmAdminPassword').value;
  const message = document.getElementById('passwordRecoveryMessage');
  const button = document.getElementById('saveAdminPasswordButton');

  message.textContent = '';

  if (password.length < 8) {
    message.textContent = 'La contraseña debe tener al menos 8 caracteres.';
    return;
  }

  if (password !== confirmation) {
    message.textContent = 'Las contraseñas no coinciden.';
    return;
  }

  if (!db) {
    message.textContent = 'No se pudo conectar con Supabase.';
    return;
  }

  button.disabled = true;
  message.textContent = 'Actualizando contraseña...';

  try {
    const { error } = await db.auth.updateUser({
      password: password
    });

    if (error) throw error;

    const { error: signOutError } = await db.auth.signOut();

    if (signOutError) throw signOutError;

    isAdmin = false;
    updateAdmin();
    isPasswordRecovery = false;

    document.getElementById('passwordRecoveryPanel').style.display = 'none';
    document.getElementById('loginPanel').style.display = 'block';

    document.getElementById('newAdminPassword').value = '';
    document.getElementById('confirmAdminPassword').value = '';
    document.getElementById('adminPassword').value = '';

    document.getElementById('loginMessage').textContent =
      'Contraseña actualizada. Inicia sesión con tu nueva contraseña.';

  } catch (error) {
    message.textContent =
      'No se pudo actualizar la contraseña: ' + error.message;
  } finally {
    button.disabled = false;
  }
}

async function requestAdminPasswordRecovery() {
  const email = document.getElementById('adminEmail').value.trim();
  const message = document.getElementById('passwordRequestMessage');
  const button = document.getElementById('requestPasswordRecoveryButton');

  message.textContent = '';

  if (!email) {
    message.textContent = 'Introduce el correo de la cuenta administradora.';
    return;
  }

  if (!db) {
    message.textContent = 'No se pudo conectar con Supabase.';
    return;
  }

  button.disabled = true;
  message.textContent = 'Solicitando recuperación...';

  try {
    const { error } = await db.auth.resetPasswordForEmail(email, {
      redirectTo: 'https://helloiamtheone.github.io/676767/'
    });

    if (error) throw error;

    message.textContent =
      'Si la dirección corresponde a una cuenta, recibirás un correo con las instrucciones de recuperación.';
  } catch (error) {
    message.textContent =
      'No se pudo solicitar la recuperación: ' + error.message;
  } finally {
    button.disabled = false;
  }
}


/* =================================
   ACCESO DINÁMICO A SECRET57
   DIÁLOGO DE AUTORIZACIÓN
================================= */

(function () {
    const originalShow = window.show;
    let secret57EntryAuthorized = false;

    const overlay = document.getElementById("secret57AccessOverlay");
    const dialogue = document.getElementById("secret57AccessDialogue");

    const denied = document.getElementById("secret57AccessDenied");
    const challenge = document.getElementById("secret57AccessChallenge");
    const burned = document.getElementById("secret57AccessBurned");
    const granted = document.getElementById("secret57AccessGranted");

    const input = document.getElementById("secret57AccessCode");
    const submit = document.getElementById("secret57AccessSubmit");

    window.areSecret57CodesVisible = function () {
        return (
            typeof window.areSecret57CodesUnlocked === "function" &&
            window.areSecret57CodesUnlocked()
        );
    };

    function hideAllAccessStates() {
        denied.hidden = true;
        challenge.hidden = true;
        burned.hidden = true;
        granted.hidden = true;
    }

    window.openSecret57Access = function () {
        if (!overlay || !dialogue) return;

        secret57EntryAuthorized = false;

        hideAllAccessStates();

        dialogue.classList.remove("burning");

        input.value = "";
        input.disabled = false;
        submit.disabled = false;

        overlay.hidden = false;

        if (!window.areSecret57CodesVisible()) {
            denied.hidden = false;
            return;
        }

        challenge.hidden = false;

        setTimeout(() => {
            input.focus();
        }, 150);
    };

    window.submitSecret57AccessCode = function () {
        if (challenge.hidden || input.disabled) return;

        if (!window.areSecret57CodesVisible()) {
            hideAllAccessStates();
            denied.hidden = false;
            return;
        }

        if (input.value.trim() !== "8757") {
            input.disabled = true;
            submit.disabled = true;

            challenge.hidden = true;

            dialogue.classList.add("burning");

            dialogue.addEventListener("animationend", function (event) {
                if (
                    event.target !== dialogue ||
                    event.animationName !== "secret57AccessBurn"
                ) return;

                burned.hidden = false;
            });

            return;
        }

        challenge.hidden = true;
        granted.hidden = false;
    };

    window.enterSecret57 = function () {
        if (!window.areSecret57CodesVisible()) {
            hideAllAccessStates();
            denied.hidden = false;
            return;
        }

        secret57EntryAuthorized = true;
        overlay.hidden = true;

        window.show("secret57");
    };

    window.show = function (id) {
        if (id === "secret57") {
            if (
                !secret57EntryAuthorized ||
                !window.areSecret57CodesVisible()
            ) {
                secret57EntryAuthorized = false;
                return;
            }

            secret57EntryAuthorized = false;

            document.querySelectorAll(".page").forEach(page => {
                page.classList.remove("active");
            });

            const section = document.getElementById("secret57");

            if (!section) return;

            section.classList.add("active");

            document.body.classList.remove(
                "secret2-mode",
                "secret3-mode",
                "secret3-final-mode"
            );

            document.body.classList.add("secret-mode");
            return;
        }

        secret57EntryAuthorized = false;
        originalShow(id);
    };

    const trigger = document.getElementById("secret57Trigger");

    if (trigger) {
        trigger.addEventListener("click", function () {
            window.openSecret57Access();
        });
    }

    const secret57Observer = new MutationObserver(function () {
        const section = document.getElementById("secret57");

        if (
            section &&
            section.classList.contains("active") &&
            !window.areSecret57CodesVisible()
        ) {
            const originalRecordSecretUnlock = window.recordSecretUnlock;

            window.recordSecretUnlock = function () {};

            try {
                originalShow("secret");
            } finally {
                window.recordSecretUnlock = originalRecordSecretUnlock;
            }
        }
    });

    secret57Observer.observe(document.documentElement, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ["class", "style"]
    });
})();


/* SECRET 57 — DETECCIÓN Y REVELACIÓN DEL CÓDIGO 98 */

(function () {
    let touchCount = 0;
    let code98Revealed = false;

    const selector =
        "#secret57 .secret57-floating-symbol, #secret57 .secret57-extra-symbol";

    const section = document.getElementById("secret57");
    const overlay = document.getElementById("secret57Code98");

    function hasAccess() {
        return (
            typeof window.areSecret57CodesVisible === "function" &&
            window.areSecret57CodesVisible()
        );
    }

    function resetCode98() {
    touchCount = 0;
    code98Revealed = false;

    if (overlay && overlay.classList.contains("active")) {
        overlay.classList.remove("active");
        overlay.setAttribute("aria-hidden", "true");
    }
}

window.closeSecret57Code98 = function () {
    resetCode98();
};

    function checkAccess() {
        if (!hasAccess()) {
            resetCode98();

            if (section?.classList.contains("active")) {
                window.show("secret");
            }
        }
    }

    function revealCode98() {
        if (!hasAccess() || !section?.classList.contains("active")) {
            resetCode98();
            return;
        }

        if (!overlay) return;

        code98Revealed = true;
        overlay.classList.add("active");
        overlay.setAttribute("aria-hidden", "false");
    }

    document.addEventListener("pointerdown", function (event) {
        if (!hasAccess() || !section?.classList.contains("active")) {
            resetCode98();
            return;
        }

        if (code98Revealed) return;

        const elements = document.elementsFromPoint(
            event.clientX,
            event.clientY
        );

        const symbol = elements
            .map(element => element.closest(selector))
            .find(element => element);

        if (!symbol || symbol.classList.contains("secret57-touched")) {
            return;
        }

        symbol.style.animationDelay = "0s";
        symbol.classList.add("secret57-touched");

        touchCount++;

        if (touchCount >= 9) {
            revealCode98();
        }

        setTimeout(function () {
            symbol.classList.remove("secret57-touched");
        }, 1400);
    }, true);

    window.addEventListener("profile-history-loaded", checkAccess);
    window.addEventListener("profile-settings-updated", checkAccess);

    const accessObserver = new MutationObserver(checkAccess);

    accessObserver.observe(document.documentElement, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ["class"]
    });
})();




window.toggleDiagnosticsCenter = function () {
    if (!document.body.classList.contains('admin-mode')) return;

    const overlay = document.getElementById('diagnosticsOverlay');
    const panel = document.getElementById('diagnosticsWindow');

    if (!overlay || !panel) return;

    overlay.classList.remove('closing');
    panel.classList.remove('closing');

    overlay.style.display = 'flex';
};

window.closeDiagnosticsCenter = function () {
    const overlay = document.getElementById('diagnosticsOverlay');
    const panel = document.getElementById('diagnosticsWindow');

    if (!overlay || !panel || overlay.style.display === 'none') return;

    overlay.classList.add('closing');
    panel.classList.add('closing');

    setTimeout(function () {
        overlay.style.display = 'none';
        overlay.classList.remove('closing');
        panel.classList.remove('closing');
    }, 140);
};



window.runSystemDiagnostics = function () {
    if (!document.body.classList.contains('admin-mode')) return;

    const results = document.getElementById('systemDiagnosticsResults');
    if (!results) return;

    const checks = [
        ['JavaScript principal', typeof window.show === 'function'],
        ['Carga de documentos', typeof loadDocs === 'function'],
        ['Cliente Supabase', typeof db !== 'undefined' && db !== null],
        ['Ventana de diagnóstico', !!document.getElementById('diagnosticsOverlay')],
        ['Prueba JavaScript', !!document.getElementById('testJS')]
    ];

    results.innerHTML = checks.map(([name, ok]) =>
        '<p class="' + (ok ? 'diagnostic-ok' : 'diagnostic-error') + '">' +
        (ok ? '✓ ' : '✕ ') + name +
        (ok ? ' · DISPONIBLE' : ' · NO DISPONIBLE') +
        '</p>'
    ).join('');
};



window.runConnectionDiagnostics = async function () {
    if (!document.body.classList.contains('admin-mode')) return;

    const results = document.getElementById('connectionDiagnosticsResults');
    if (!results) return;

    if (typeof db === 'undefined' || !db) {
        results.textContent = '✕ Cliente Supabase no inicializado.';
        results.className = 'diagnostic-error';
        return;
    }

    results.textContent = 'VERIFICANDO AUTENTICACIÓN Y BASE DE DATOS...';

    try {
        const { error: sessionError } = await db.auth.getSession();

        if (sessionError) throw sessionError;

        const { error: tableError } = await db
            .from('documents')
            .select('*')
            .limit(1);

        if (tableError) throw tableError;

        results.textContent =
            '✓ AUTENTICACIÓN Y ACCESO A LA TABLA DOCUMENTS CORRECTOS.';

        results.className = 'diagnostic-ok';

    } catch (error) {
        results.textContent =
            '✕ ERROR: ' +
            (error.message || 'No se pudo completar la verificación.');

        results.className = 'diagnostic-error';
    }
};



window.diagnosticErrorLog = window.diagnosticErrorLog || [];

window.addEventListener('error', function (event) {
    if (!document.body.classList.contains('admin-mode')) return;

    window.diagnosticErrorLog.push({
        message: event.message || 'Error desconocido',
        file: event.filename || 'Archivo desconocido',
        line: event.lineno || 0,
        time: new Date().toLocaleTimeString()
    });
});

window.addEventListener('unhandledrejection', function (event) {
    if (!document.body.classList.contains('admin-mode')) return;

    const reason = event.reason;

    window.diagnosticErrorLog.push({
        message: 'Error asíncrono: ' +
            (reason && reason.message
                ? reason.message
                : String(reason || 'Error desconocido')),
        file: 'Promesa no controlada',
        line: 0,
        time: new Date().toLocaleTimeString()
    });
});

window.renderDiagnosticErrors = function () {
    if (!document.body.classList.contains('admin-mode')) return;

    const results = document.getElementById('diagnosticErrorsResults');
    if (!results) return;

    const errors = window.diagnosticErrorLog;

    if (!errors.length) {
        results.textContent = 'No hay errores registrados.';
        return;
    }

    results.replaceChildren();

    errors.forEach(function (error) {
        const item = document.createElement('p');

        item.className = 'diagnostic-error';
        item.textContent =
            '[' + error.time + '] ' +
            error.message + ' · ' +
            error.file + ' · Línea ' + error.line;

        results.appendChild(item);
    });
};

window.clearDiagnosticErrors = function () {
    if (!document.body.classList.contains('admin-mode')) return;

    window.diagnosticErrorLog = [];

    const results = document.getElementById('diagnosticErrorsResults');
    if (results) {
        results.textContent = 'Registro limpiado.';
    }
};



/* TRAMPA Y RESOLUCIÓN DEL SECRETO 57 */

window.secret57Resolved = false;

window.activateSecret57Trap = function () {
    const button = document.getElementById('secret57TrapButton');
    const dialogue = document.getElementById('secret57TrapDialogue');

    if (!button || !dialogue) return;

    // Si el secreto ya fue resuelto, VOLVER regresa a la sección anterior.
    if (window.secret57Resolved) {
        if (typeof window.show === 'function') {
            window.show('secret');
        }
        return;
    }

    if (button.disabled) return;

    button.disabled = true;
    button.classList.add('burning');

    setTimeout(function () {
        button.classList.remove('burning');
        button.classList.add('burned');

        setTimeout(function () {
    if (window.secret57Resolved) return;

    dialogue.classList.add('visible');
}, 800);

    }, 2200);
};



window.submitSecret57Code = function () {
    const input = document.getElementById('secret57Input');
    const submit = document.getElementById('secret57Submit');
    const overlay = document.getElementById('secret57ConfirmOverlay');

    if (
        !input || !submit || !overlay ||
        window.secret57Resolved ||
        window.secret57ConfirmPending
    ) return;

    if (input.value.trim() !== '875798') {
        input.classList.add('invalid');

        setTimeout(function () {
            input.classList.remove('invalid');
        }, 700);

        return;
    }

    // Código correcto: esperar confirmación.
    window.secret57ConfirmPending = true;

    input.disabled = true;
    submit.disabled = true;

    overlay.hidden = false;
};

window.confirmSecret57Animation = function () {
    const input = document.getElementById('secret57Input');
    const submit = document.getElementById('secret57Submit');
    const overlay = document.getElementById('secret57ConfirmOverlay');
    const sign = document.querySelector('#secret57 .secret57-sign');
    const scene = document.querySelector('#secret57 .secret57-scene');
    const finalMessage = document.getElementById('secret57FinalMessage');
    const trapButton = document.getElementById('secret57TrapButton');
    const dialogue = document.getElementById('secret57TrapDialogue');

    if (
        !input || !submit || !overlay || !sign || !scene ||
        !finalMessage || !trapButton || !dialogue ||
        !window.secret57ConfirmPending ||
        window.secret57Resolved
    ) return;

    overlay.hidden = true;
    window.secret57ConfirmPending = false;
    window.secret57Resolved = true;

    input.disabled = true;
    submit.disabled = true;

    sign.classList.add('resolved', 'crack-start');
    scene.classList.add('resolved');

    // FASE 1: la grieta comienza a crecer.
    setTimeout(function () {
        sign.classList.add('crack-growing');
    }, 900);

    // FASE 2: el cartel empieza a ceder y quemarse.
    setTimeout(function () {
        sign.classList.add('breaking');
    }, 4900);

    // FASE 3: termina la ruptura y se registra el secreto.
    setTimeout(function () {
        sign.classList.add('revealed');
        finalMessage.classList.add('visible');

        if (typeof window.recordSecretUnlock === "function") {
            window.recordSecretUnlock("secret4");
        }
    }, 6200);

    // Restaurar el botón VOLVER y resolver la trampa.
    if (dialogue.classList.contains('visible')) {
        dialogue.classList.add('secret57-dialogue-burning');

        setTimeout(function () {
            dialogue.classList.remove('visible');
            dialogue.classList.remove('secret57-dialogue-burning');
            dialogue.classList.add('secret57-dialogue-gone');

            trapButton.classList.remove('burned');
            trapButton.classList.add('secret57-return-restored');
            trapButton.disabled = false;
        }, 1300);

    } else {
        trapButton.disabled = false;
        trapButton.classList.remove('burning', 'burned');
        trapButton.classList.add('secret57-return-restored');
    }
};


/* =================================
   ACCESO AL MODO TESTER
================================= */

window.openTesterMode = function () {
    const profile = window.currentProfile;
    const account = window.currentAccountCode;

    const isTester =
        profile?.username?.toLowerCase() === "sebastian" &&
        account?.account_code === "KC-3011-6547";

    if (!isTester) return;

    const modal = document.getElementById("testerAccessModal");
    if (!modal) return;

    modal.hidden = false;
};

window.closeTesterMode = function () {
    const modal = document.getElementById("testerAccessModal");

    if (modal) {
        modal.hidden = true;
    }
};


/* =================================
   VALIDACIÓN DEL ACCESO TESTER
================================= */

window.verifyTesterAccess = function () {
    const profile = window.currentProfile;
    const user = window.currentProfileUser;
    const account = window.currentAccountCode;

    const input = document.getElementById("testerAccessCode");
    const message = document.getElementById("testerAccessMessage");

    if (!input || !message) return;

    const enteredCode = input.value.trim().toUpperCase();

    const authorized =
        user &&
        profile?.username?.toLowerCase() === "sebastian" &&
        account?.account_code === "KC-3011-6547" &&
        enteredCode === account.account_code;

    if (!authorized) {
        message.textContent = "Código incorrecto o acceso no autorizado.";
        return;
    }

window.testerModeActive = true;
window.testerUnlockedSections.clear();

    message.textContent = "Código aceptado. Acceso autorizado.";

setTimeout(() => {
    const testerSection = document.getElementById("testerSettingsSection");

    if (!testerSection) return;

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    testerSection.classList.add("active");
    document.body.classList.remove("secret-mode", "secret2-mode");

    closeTesterMode();
    window.scrollTo(0, 0);
}, 700);
};

/* PANEL DE CONFIGURACIONES TESTER */

window.toggleTesterSettings = function (enabled) {
    const panel = document.getElementById("testerSettingsPanel");

    if (!panel) return;

    panel.hidden = !enabled;

    if (!enabled) {
        [
            "testerNavigationPanel",
            "testerGeneralColorPanel",
            "testerUnlockSectionsPanel"
        ].forEach(id => {
            const secondaryPanel = document.getElementById(id);

            if (secondaryPanel) {
                secondaryPanel.hidden = true;
            }
        });
    }
};

window.resetTesterSettings = function () {
    if (!confirm("¿Deseas reiniciar todas las configuraciones de Tester?")) {
        return;
    }

    const ids = [
        "testerSettingsToggle",
        "testerNavigationToggle",
        "testerGeneralColorToggle",
        "testerUnlockSectionsToggle"
    ];

    ids.forEach(id => {
        const toggle = document.getElementById(id);
        if (toggle) toggle.checked = false;
    });

    const panels = [
        "testerSettingsPanel",
        "testerNavigationPanel",
        "testerGeneralColorPanel",
        "testerUnlockSectionsPanel"
    ];

    panels.forEach(id => {
        const panel = document.getElementById(id);
        if (panel) panel.hidden = true;
    });

    const buttons = [
        "testerNavigationManageButton",
        "testerGeneralColorManageButton",
        "testerUnlockSectionsManageButton"
    ];

    buttons.forEach(id => {
        const button = document.getElementById(id);
        if (button) button.hidden = true;
    });

    document.querySelectorAll("[data-tester-section]").forEach(checkbox => {
        checkbox.checked = false;
    });

    window.testerUnlockedSections.clear();
    window.testerUnlockAllEnabled = false;
    window.testerGeneralColorEnabled = false;

    if (typeof window.renderTesterNavigation === "function") {
        window.renderTesterNavigation();
    }
};

window.returnToNormalMode = function () {
    if (!confirm("¿Deseas regresar al Modo Normal?")) return;

    window.resetTesterPermissions();

    document.body.classList.remove(
        "secret-mode",
        "secret2-mode",
        "secret3-mode",
        "secret3-final-mode",
        "secret57-mode"
    );

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const home = document.getElementById("home");

    if (home) home.classList.add("active");

    window.scrollTo(0, 0);
};

window.enterTesterMode = function () {
    if (!confirm("¿Deseas entrar al Modo Tester con las configuraciones seleccionadas?")) return;

    if (typeof window.isTesterModeAuthorized !== "function" ||
        !window.isTesterModeAuthorized()) {
        return;
    }

    const settings = document.getElementById("testerSettingsSection");
    const tester = document.getElementById("testerModeSection");

    if (!settings || !tester) return;

    window.testerModeActive = true;

    settings.classList.remove("active");
    tester.classList.add("active");

    if (typeof window.renderTesterNavigation === "function") {
        window.renderTesterNavigation();
    }

    window.scrollTo(0, 0);
};

window.returnToTesterSettings = function () {
    const settings = document.getElementById("testerSettingsSection");
    const tester = document.getElementById("testerModeSection");

    if (!settings || !tester) return;

    [
        "testerNavigationPanel",
        "testerGeneralColorPanel",
        "testerUnlockSectionsPanel"
    ].forEach(id => {
        const panel = document.getElementById(id);
        if (panel) panel.hidden = true;
    });

    const buttonSettings = {
        testerNavigationManageButton: "testerNavigationToggle",
        testerGeneralColorManageButton: "testerGeneralColorToggle",
        testerUnlockSectionsManageButton: "testerUnlockSectionsToggle"
    };

    Object.entries(buttonSettings).forEach(([buttonId, toggleId]) => {
        const button = document.getElementById(buttonId);
        const toggle = document.getElementById(toggleId);

        if (button) {
            button.hidden = !toggle || !toggle.checked;
        }
    });

    tester.classList.remove("active");
    settings.classList.add("active");

    window.scrollTo(0, 0);
};

window.exitTesterMode = function () {
    if (!confirm("¿Deseas salir del Modo Tester?")) return;

    window.resetTesterPermissions();

    window.testerModeActive = false;

    document.body.classList.remove(
        "secret-mode",
        "secret2-mode",
        "secret3-mode",
        "secret3-final-mode",
        "secret57-mode"
    );

    [
        "testerNavigationPanel",
        "testerGeneralColorPanel",
        "testerUnlockSectionsPanel"
    ].forEach(id => {
        const panel = document.getElementById(id);
        if (panel) panel.hidden = true;
    });

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const home = document.getElementById("home");

    if (home) home.classList.add("active");

    window.scrollTo(0, 0);
};

/* =================================
   PERMISOS TEMPORALES DEL TESTER
================================= */

window.testerModeActive = false;

window.testerUnlockedSections = new Set();

window.isTesterModeAuthorized = function () {
    const profile = window.currentProfile;
    const user = window.currentProfileUser;
    const account = window.currentAccountCode;

    return Boolean(
        window.testerModeActive &&
        user &&
        profile?.username?.toLowerCase() === "sebastian" &&
        account?.account_code === "KC-3011-6547"
    );
};

window.testerUnlockSection = function (sectionId) {
    if (!window.isTesterModeAuthorized()) return false;

    window.testerUnlockedSections.add(sectionId);

    return true;
};

window.resetTesterPermissions = function () {
    window.testerModeActive = false;
    window.testerUnlockedSections.clear();
    window.testerUnlockAllEnabled = false;
    window.testerGeneralColorEnabled = false;

    document.querySelectorAll("[data-tester-section]").forEach(checkbox => {
        checkbox.checked = false;
    });

    [
        "testerNavigationToggle",
        "testerGeneralColorToggle",
        "testerUnlockSectionsToggle"
    ].forEach(id => {
        const toggle = document.getElementById(id);
        if (toggle) toggle.checked = false;
    });

    [
        "testerNavigationManageButton",
        "testerGeneralColorManageButton",
        "testerUnlockSectionsManageButton",
        "testerNavigationPanel",
        "testerGeneralColorPanel",
        "testerUnlockSectionsPanel"
    ].forEach(id => {
        const element = document.getElementById(id);
        if (element) element.hidden = true;
    });
};

/* =================================
   DESBLOQUEO TEMPORAL DE SECCIONES
================================= */

 window.toggleTesterUnlockSections = function (enabled) {
    const toggle = document.getElementById("testerUnlockSectionsToggle");
    const button = document.getElementById("testerUnlockSectionsManageButton");
    const panel = document.getElementById("testerUnlockSectionsPanel");

    if (!window.isTesterModeAuthorized()) {
        if (toggle) toggle.checked = false;
        if (button) button.hidden = true;
        if (panel) panel.hidden = true;

        document.querySelectorAll("[data-tester-section]").forEach(checkbox => {
            checkbox.checked = false;
        });

        window.testerUnlockAllEnabled = false;
        window.testerUnlockedSections.clear();
        return;
    }

    window.testerUnlockAllEnabled = Boolean(enabled);
    window.testerUnlockedSections.clear();

    if (!enabled && panel) {
        panel.hidden = true;
    }

    document.querySelectorAll("[data-tester-section]").forEach(checkbox => {
        checkbox.checked = Boolean(enabled);
    });

    if (enabled) {
        [
            "secret",
            "secret2",
            "secret3",
            "secret3Final",
            "secret57"
        ].forEach(id => {
            window.testerUnlockedSections.add(id);
        });
    }

    if (button) button.hidden = !enabled;

    if (typeof window.renderTesterNavigation === "function") {
        window.renderTesterNavigation();
    }
};

window.manageTesterUnlockSections = function () {
    if (!window.isTesterModeAuthorized()) return;

    const panel = document.getElementById("testerUnlockSectionsPanel");

    if (!panel || window.testerUnlockedSections.size === 0) {
        if (panel) panel.hidden = true;
        return;
    }

    panel.hidden = !panel.hidden;
};

window.toggleTesterSectionAccess = function (checkbox) {
    if (!window.isTesterModeAuthorized()) {
        checkbox.checked = false;
        return;
    }

    const sectionId = checkbox.dataset.testerSection;

    const validSections = [
        "secret",
        "secret2",
        "secret3",
        "secret3Final",
        "secret57"
    ];

    if (!validSections.includes(sectionId)) {
        checkbox.checked = false;
        return;
    }

    if (checkbox.checked) {
        window.testerUnlockedSections.add(sectionId);
    } else {
        window.testerUnlockedSections.delete(sectionId);
    }

    window.testerUnlockAllEnabled =
        window.testerUnlockedSections.size === 5;

    const manageButton = document.getElementById("testerUnlockSectionsManageButton");
    const mainToggle = document.getElementById("testerUnlockSectionsToggle");

    if (manageButton) {
        manageButton.hidden = window.testerUnlockedSections.size === 0;
    }

    if (mainToggle) {
        mainToggle.checked = window.testerUnlockAllEnabled;
    }

    if (typeof window.renderTesterNavigation === "function") {
        window.renderTesterNavigation();
    }
};

/* =================================
   NAVEGACIÓN SEGURA DEL TESTER
================================= */

window.openTesterSection = function (sectionId) {
    if (!window.isTesterModeAuthorized()) return;

    if (!window.testerUnlockedSections.has(sectionId)) return;

    const allowedSections = [
        "secret",
        "secret2",
        "secret3",
        "secret3Final",
        "secret57"
    ];

    if (!allowedSections.includes(sectionId)) return;

    const target = document.getElementById(sectionId);
    if (!target) return;

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    target.classList.add("active");

    document.body.classList.remove(
    "secret-mode",
    "secret2-mode",
    "secret3-mode",
    "secret3-final-mode",
    "secret57-mode"
);

    if (sectionId === "secret") {
        document.body.classList.add("secret-mode");
    }

    if (sectionId === "secret2") {
        document.body.classList.add("secret2-mode");

        if (typeof resetSecret2Challenge === "function") {
            resetSecret2Challenge();
        }
    }

    if (sectionId === "secret3") {
        document.body.classList.add("secret3-mode");
    }

    if (sectionId === "secret3Final") {
        document.body.classList.add("secret3-final-mode");
    }

    if (sectionId === "secret57") {
    document.body.classList.add("secret57-mode");
}

    window.scrollTo(0, 0);
};

/* COLOREO GENERAL TESTER */

window.toggleTesterGeneralColor = function (enabled) {
    const toggle = document.getElementById("testerGeneralColorToggle");
    const button = document.getElementById("testerGeneralColorManageButton");
    const panel = document.getElementById("testerGeneralColorPanel");

    if (!window.isTesterModeAuthorized()) {
        if (toggle) toggle.checked = false;
        if (button) button.hidden = true;
        if (panel) panel.hidden = true;

        window.testerGeneralColorEnabled = false;
        return;
    }

    window.testerGeneralColorEnabled = Boolean(enabled);

    if (panel && !enabled) panel.hidden = true;
    if (button) button.hidden = !enabled;
};

window.manageTesterGeneralColor = function () {
    if (!window.isTesterModeAuthorized()) return;

    const toggle = document.getElementById("testerGeneralColorToggle");
    const panel = document.getElementById("testerGeneralColorPanel");

    if (!toggle || !toggle.checked || !panel) {
        if (panel) panel.hidden = true;
        return;
    }

    panel.hidden = !panel.hidden;
};

/* =================================
   NAVEGACIÓN ENTRE SECCIONES TESTER
================================= */

window.toggleTesterNavigation = function (enabled) {
    const panel = document.getElementById("testerNavigationPanel");
    const toggle = document.getElementById("testerNavigationToggle");
    const button = document.getElementById("testerNavigationManageButton");

    if (!window.isTesterModeAuthorized()) {
        if (toggle) toggle.checked = false;
        if (panel) panel.hidden = true;
        if (button) button.hidden = true;
        return;
    }

    if (panel) panel.hidden = true;
    if (button) button.hidden = !enabled;

    if (enabled) {
        window.renderTesterNavigation();
    }
};

window.manageTesterNavigation = function () {
    if (!window.isTesterModeAuthorized()) return;

    const toggle = document.getElementById("testerNavigationToggle");
    const panel = document.getElementById("testerNavigationPanel");

    if (!toggle || !toggle.checked || !panel) {
        if (panel) panel.hidden = true;
        return;
    }

    panel.hidden = !panel.hidden;
};

window.manageTesterSettings = function () {
    if (!window.isTesterModeAuthorized()) return;

    const settings = document.getElementById("testerSettingsSection");
    const mode = document.getElementById("testerModeSection");

    if (!settings || !mode) return;

    mode.hidden = true;
    settings.hidden = false;
};


/* NAVEGACIÓN DEL MODO TESTER */

window.renderTesterNavigation = function () {
    const list = document.getElementById("testerNavigationList");
    const toggle = document.getElementById("testerNavigationToggle");

    if (!list) return;

    list.replaceChildren();

    if (
        !window.isTesterModeAuthorized() ||
        !toggle ||
        !toggle.checked
    ) {
        return;
    }

    const sections = [
        { id: "secret", label: "SECRETO 1" },
        { id: "secret2", label: "SECRETO 2" },
        { id: "secret3", label: "SECRETO 3" },
        { id: "secret3Final", label: "SECCIÓN FINAL" },
        { id: "secret57", label: "SECRETO 4" }
    ];

    const unlocked = sections.filter(section =>
        window.testerUnlockedSections.has(section.id)
    );

    if (unlocked.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No hay secciones desbloqueadas.";
        list.appendChild(message);
        return;
    }

    unlocked.forEach(section => {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = section.label;

        button.addEventListener("click", function () {
            window.openTesterSection(section.id);
        });

        list.appendChild(button);
    });
};