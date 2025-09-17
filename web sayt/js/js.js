// Preview helpers
    function previewFile(inputEl, previewElId) {
      const file = inputEl.files && inputEl.files[0];
      const preview = document.getElementById(previewElId);
      if (!file) { if(preview) { preview.innerHTML = 'Preview'; preview.style.backgroundImage = ''; } return; }
      const reader = new FileReader();
      reader.onload = function(e) {
        if (!preview) return;
        preview.innerHTML = '';
        const img = document.createElement('img');
        img.src = e.target.result;
        preview.appendChild(img);
      }
      reader.readAsDataURL(file);
    }

    // safe listeners (check elements exist)
    const file3x4 = document.getElementById('file-3x4');
    if (file3x4) file3x4.addEventListener('change', function(){ previewFile(this, 'preview-3x4'); });
    const filerestore = document.getElementById('file-restore');
    if (filerestore) filerestore.addEventListener('change', function(){ previewFile(this, 'preview-restore'); });
    const attach = document.getElementById('attach');
    if (attach) attach.addEventListener('change', function(){ /* optional preview for full form */ });

    // Simulate actions (replace with backend calls)
    function prepare3x4() {
      const input = document.getElementById('file-3x4');
      if (!input || !input.files.length) { alert('Iltimos, rasmni yuklang.'); return; }
      alert('3x4 fotosurat tayyorlash uchun rasm qabul qilindi. Ariza yuboring yoki bog\'lanish uchun telefon qoldiring.');
    }

    function prepareRestore() {
      const input = document.getElementById('file-restore');
      if (!input || !input.files.length) { alert('Iltimos, tiklanadigan rasmni yuklang.'); return; }
      alert('Rasm qabul qilindi. Biz uni tekshirib, tiklash bo\'yicha taklif yuboramiz.');
    }

    function submitQuickForm() {
      const nameEl = document.getElementById('name');
      const phoneEl = document.getElementById('phone');
      const serviceEl = document.getElementById('service');
      const name = nameEl ? nameEl.value.trim() : '';
      const phone = phoneEl ? phoneEl.value.trim() : '';
      const service = serviceEl ? serviceEl.value : '';
      if (!name || !phone) { alert('Ism va telefonni kiriting.'); return; }
      alert('Ariza qabul qilindi. Tez orada bog\'lanamiz. (' + service + ')');
      const qf = document.getElementById('quick-form'); if (qf) qf.reset();
    }

    function submitFullForm() {
      const fname = document.getElementById('fname') ? document.getElementById('fname').value.trim() : '';
      const email = document.getElementById('femail') ? document.getElementById('femail').value.trim() : '';
      const phone = document.getElementById('fphone') ? document.getElementById('fphone').value.trim() : '';
      if (!fname || !email || !phone) { alert('Ism, email va telefonni to\'ldiring.'); return; }
      alert('Batafsil ariza qabul qilindi. Rahmat!');
      const ff = document.getElementById('full-form'); if (ff) ff.reset();
    }

    function resetFullForm() { const ff = document.getElementById('full-form'); if (ff) ff.reset(); }

    // Optional: smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', function(e){
        const id = this.getAttribute('href');
        if (id.length>1 && document.querySelector(id)) {
          e.preventDefault();
          document.querySelector(id).scrollIntoView({behavior:'smooth', block:'start'});
        }
      });
    });

    // theme switch wiring using the pretty control
    (function(){
      const checkbox = document.getElementById('input');
      const STORAGE_KEY = 'site-theme'; // 'light' or 'dark'
      function applyTheme(theme) {
        if (theme === 'light') {
          document.body.classList.add('light');
        } else {
          document.body.classList.remove('light');
        }
      }
      // init from storage (default dark)
      const saved = localStorage.getItem(STORAGE_KEY);
      applyTheme(saved === 'light' ? 'light' : 'dark');
      // set checkbox state to match theme (checked = dark)
      if (checkbox) {
        checkbox.checked = !(saved === 'light');
        checkbox.addEventListener('change', function(){
          const theme = this.checked ? 'dark' : 'light';
          localStorage.setItem(STORAGE_KEY, theme);
          applyTheme(theme);
        });
      }
    })();

    // Mobile-friendly touch hint (small)
    if (/Mobi|Android/i.test(navigator.userAgent)) {
      console.log('Mobile client detected — responsive layout active');
    }
    