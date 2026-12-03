(() => {
  const places = window.PLACES || [];
  const landing = document.querySelector('#landing');
  const app = document.querySelector('#app');
  const list = document.querySelector('#placeList');
  const content = document.querySelector('#content');
  let selected = 0;
  let view = 'learn';
  let answers = {};
  let quizSessions = {};
  let photoTimer = null;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function renderList() {
    list.innerHTML = places.map((p, i) => `<button class="place-button ${i===selected?'selected':''}" data-index="${i}" aria-current="${i===selected?'true':'false'}"><span class="place-number">${String(i+1).padStart(2,'0')}</span><span class="place-name">${esc(p.name)}<small>${esc(p.tag)}</small></span><span class="place-arrow">↗</span></button>`).join('');
  }
  function mapUrl(p, embed=false) {
    const q = encodeURIComponent(p.mapQuery || p.name);
    return embed ? `https://maps.google.com/maps?q=${q}&output=embed` : `https://www.google.com/maps/search/?api=1&query=${q}`;
  }
  function renderLearn(p) {
    if (photoTimer) clearInterval(photoTimer);
    const doc = (window.HISTORY_DOCS || {})[p.id] || { body: '', sources: [] };
    const gallery = (window.CURATED_GALLERIES || {})[p.id] || [];
    const citationTokens = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d').split(/[^a-z0-9]+/).filter(t=>t.length>2&&!['trong','theo','duoc','ngay','nam','tinh','mien','khu','cua','mot','cac','tai','bao','dong','nha','lich','su','tu','lieu','thong','tin'].includes(t));
    const relevantSources = line => (doc.sources || []).map(s=>{
      let title=String(s.title||'').replace(/^liên kết tư liệu về\s*/i,'').replace(/\s+[–—-]\s+(báo|báo và|wikipedia|đồng nai).*/i,'');
      const st=citationTokens(title), lt=citationTokens(line); if(!st.length)return null;
      const hits=st.filter(t=>lt.includes(t)); const score=hits.length/(Math.min(st.length,5));
      return score>=0.34?{...s,title,score}:null;
    }).filter(Boolean).sort((a,b)=>b.score-a.score).slice(0,2);
    const formatDocument = (body) => String(body || '').split(/\n+/).map(line => line.trim()).filter(Boolean).map(line => {
      if (/^(?:[IVX]+\.|\d+(?:\.\d+)*\.?\s|[A-ZÀ-Ỹ][A-ZÀ-Ỹ\s–—:()"'.,/-]{4,}$)/u.test(line) && line.length < 110) return `<h3>${esc(line)}</h3>`;
      const m = line.match(/^([^:：]{2,90}[:：])\s*(.*)$/u);
      const citations=relevantSources(line); const citeHtml=citations.length?`<span class="inline-sources"><span>Nguồn đối chiếu:</span> ${citations.map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noreferrer">${esc(s.title)} ↗</a>`).join(' ')}</span>`:'';
      return m ? `<p><strong>${esc(m[1])}</strong> ${esc(m[2])}${citeHtml}</p>` : `<p>${esc(line)}${citeHtml}</p>`;
    }).join('');
    const photo = gallery[0];
    content.innerHTML = `<div class="content-head"><div><p class="eyebrow">HỒ SƠ ĐỊA DANH <span>/</span> ${esc(p.era)}</p><h1>${esc(p.name)}</h1><p class="location-line"><span>⌖</span> ${esc(p.location)}</p></div><div class="index-stamp">${String(selected+1).padStart(2,'0')}<small>/ ${String(places.length).padStart(2,'0')}</small></div></div>
      <div class="feature-grid"><article class="photo-card ${photo?'has-photo':'no-photo'}"><div class="photo-overlay"></div>${photo?`<img class="site-photo" src="${esc(photo.image)}" alt="${esc(photo.alt || photo.title)}"><div class="photo-label"><span class="event-title">${esc(photo.title)}</span></div><div class="gallery-controls ${gallery.length>1?'':'single'}"><button class="gallery-prev" aria-label="Ảnh trước">‹</button><span class="gallery-counter">01 / ${String(gallery.length).padStart(2,'0')}</span><button class="gallery-next" aria-label="Ảnh tiếp theo">›</button></div><div class="photo-credit">Nguồn: <a href="${esc(photo.sourceUrl)}" target="_blank" rel="noreferrer">${esc(photo.source)}</a></div>`:`<div class="photo-placeholder"><span>✳</span><small>Chưa có ảnh địa điểm được xác minh để đưa vào.</small></div><div class="photo-label"><span class="event-title">${esc(p.name)}</span></div>`}</article>
      <article class="map-card"><div class="card-kicker"><span class="pin-icon">⌖</span><span>VỊ TRÍ ĐỊA DANH</span></div><div class="map-frame"><iframe title="Bản đồ ${esc(p.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${mapUrl(p,true)}"></iframe><span class="map-badge">BẢN ĐỒ THAM KHẢO</span></div><div class="map-bottom"><p>${esc(p.locationNote || 'Bản đồ mở theo tên địa danh/khu vực được ghi trong tư liệu; vị trí có thể mang tính định hướng.')}</p><a href="${mapUrl(p)}" target="_blank" rel="noreferrer">Mở Google Maps <span>↗</span></a></div></article></div>
      <article class="story-card"><div class="story-heading"><p class="eyebrow">TOÀN VĂN TÀI LIỆU</p><span class="story-line"></span></div><div class="story-body full-document">${formatDocument(doc.body)}</div>${doc.sources?.length?`<details class="source-list" open><summary>Trang thông tin và liên kết trong tài liệu <span>${doc.sources.length} nguồn</span></summary><ol>${doc.sources.map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noreferrer">${esc(s.title)} <span>↗</span></a></li>`).join('')}</ol></details>`:''}</article>
      <div class="content-bottom"><span>NGUỒN: TÀI LIỆU DO NGƯỜI DÙNG CUNG CẤP</span><button class="next-place" id="nextPlace">Địa danh tiếp theo <b>→</b></button></div>`;
    if (photo && gallery.length > 1) {
      let index = 0;
      const show = (n) => {
        index = (n + gallery.length) % gallery.length;
        const g = gallery[index];
        const img = content.querySelector('.site-photo');
        img.src = g.image; img.alt = g.alt || g.title;
        content.querySelector('.event-title').textContent = g.title;
        content.querySelector('.gallery-counter').textContent = `${String(index+1).padStart(2,'0')} / ${String(gallery.length).padStart(2,'0')}`;
        const source = content.querySelector('.photo-credit a'); source.href = g.sourceUrl; source.textContent = g.source;
      };
      content.querySelector('.gallery-prev').onclick = () => show(index-1);
      content.querySelector('.gallery-next').onclick = () => show(index+1);
      const restartPhotoTimer = () => { if (photoTimer) clearInterval(photoTimer); photoTimer = setInterval(() => show(index+1), 12000); };
      content.querySelector('.gallery-prev').onclick = () => { show(index-1); restartPhotoTimer(); };
      content.querySelector('.gallery-next').onclick = () => { show(index+1); restartPhotoTimer(); };
      restartPhotoTimer();
    }
    document.querySelector('#nextPlace').onclick = () => select((selected+1)%places.length);
  }
  function renderQuiz(p) {
    if (photoTimer) clearInterval(photoTimer);
    const key = p.id, bank = (window.QUIZ_BANK || {})[key] || p.quiz || [];
    if (!quizSessions[key]) quizSessions[key] = { count: 5, questions: [], selections: {}, submitted: false };
    const session = quizSessions[key];
    const shuffle = a => { const out=[...a]; for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];} return out; };
    const newRound = count => { session.count=count; session.questions=shuffle(bank).slice(0,count).map(q=>{const opts=shuffle(q.options.map((text,i)=>({text,correct:i===q.answer})));return {...q,options:opts.map(o=>o.text),answer:opts.findIndex(o=>o.correct)};});session.selections={};session.submitted=false; };
    if (!session.questions.length) newRound(session.count);
    const qset=session.questions, submitted=session.submitted;
    const score=qset.reduce((n,q,i)=>n+(session.selections[i]===q.answer?1:0),0);
    content.innerHTML = `<div class="content-head quiz-head"><div><p class="eyebrow">THỬ TÀI GHI NHỚ <span>/</span> ${esc(p.era)}</p><h1>${esc(p.name)}</h1><p class="location-line">Chọn đáp án A, B, C hoặc D; kết quả sẽ hiện sau khi nộp bài.</p></div><div class="quiz-mark">?</div></div><div class="quiz-intro"><span class="quiz-icon">✳</span><div><b>${bank.length} câu hỏi trong bộ đề</b><small>Số câu mỗi lượt</small></div><select id="quizCount" aria-label="Số câu hỏi">${[5,10,15,20].map(n=>`<option value="${n}" ${session.count===n?'selected':''}>${n} câu</option>`).join('')}</select><button id="resetQuiz" class="reset-button">Làm lại ↻</button></div><div class="question-list">${qset.map((q,qi)=>{const chosen=session.selections[qi];return `<article class="question-card"><div class="question-meta"><span>CÂU ${String(qi+1).padStart(2,'0')}</span><span>${submitted?(chosen===q.answer?'CHÍNH XÁC':'CHƯA ĐÚNG'):(chosen===undefined?'CHỌN MỘT ĐÁP ÁN':'ĐÃ CHỌN')}</span></div><h2>${esc(q.q)}</h2><div class="option-grid">${q.options.map((op,oi)=>`<button class="option ${chosen===oi?'selected-option':''} ${submitted?(oi===q.answer?'correct':chosen===oi?'incorrect':'muted'):''}" data-q="${qi}" data-opt="${oi}" ${submitted?'disabled':''}><span class="option-letter">${String.fromCharCode(65+oi)}</span>${esc(op)}${submitted&&oi===q.answer?'<span class="option-check">✓</span>':''}</button>`).join('')}</div>${submitted?`<p class="answer-note ${chosen===q.answer?'right':'wrong'}">${chosen===q.answer?'Chính xác!':'Đáp án đúng: '+String.fromCharCode(65+q.answer)+'.'} ${esc(q.explain||'')}</p>`:''}</article>`}).join('')}</div>${submitted?`<div class="quiz-result"><span>KẾT QUẢ CỦA BẠN</span><strong>${score}<small> / ${qset.length}</small></strong><p>${score===qset.length?'Xuất sắc!':`Bạn trả lời đúng ${score} trên ${qset.length} câu.`}</p><button id="retryQuiz" class="reset-button">Làm bộ câu hỏi mới ↻</button></div>`:`<div class="quiz-submit"><span>${Object.keys(session.selections).length} / ${qset.length} câu đã chọn</span><button id="submitQuiz" class="submit-button">Nộp bài <b>→</b></button></div>`}`;
    content.querySelectorAll('.option').forEach(btn=>btn.onclick=()=>{if(session.submitted)return;session.selections[+btn.dataset.q]=+btn.dataset.opt;render();});
    content.querySelector('#quizCount').onchange=e=>{newRound(+e.target.value);render();};
    content.querySelector('#resetQuiz').onclick=()=>{newRound(session.count);render();};
    content.querySelector('#submitQuiz')?.addEventListener('click',()=>{session.submitted=true;render();});
    content.querySelector('#retryQuiz')?.addEventListener('click',()=>{newRound(session.count);render();});
  }
  function render() {
    renderList();
    if (!places.length) {
      content.innerHTML = `<section class="data-error" role="alert"><span class="error-mark">!</span><p class="eyebrow">CHƯA TẢI ĐƯỢC DỮ LIỆU</p><h1>Danh sách địa danh đang trống</h1><p>Kiểm tra xem <code>data.js</code> có được đưa lên cùng thư mục với <code>index.html</code> hay không. Nếu đang chạy trên Vercel, hãy đặt đúng thư mục website làm Root Directory rồi triển khai lại.</p></section>`;
      return;
    }
    const p=places[selected]; if(!p)return; view==='learn'?renderLearn(p):renderQuiz(p);
  }
  function select(i) { selected=i; render(); }
  list.addEventListener('click',e=>{const b=e.target.closest('[data-index]');if(b)select(+b.dataset.index);});
  document.querySelectorAll('.nav-link').forEach(b=>b.addEventListener('click',()=>{view=b.dataset.view;document.querySelectorAll('.nav-link').forEach(x=>x.classList.toggle('active',x===b));render();}));
  document.querySelector('#startButton').onclick=()=>{landing.classList.add('hidden');app.classList.remove('hidden');render();window.scrollTo(0,0);};
  document.querySelector('#homeButton').onclick=()=>{app.classList.add('hidden');landing.classList.remove('hidden');window.scrollTo(0,0);};
  document.querySelector('#placeCount').textContent=`${String(places.length).padStart(2,'0')} MỤC`;
})();
