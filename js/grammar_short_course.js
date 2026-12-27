/* IELTS Warriors — Grammar Short Course (18 Google Drive Classes)
   Uses .gl / .in frosted glass cards adapted to Forest Green · White · Crimson Red */
(function () {
  'use strict';

  const MASTER_FOLDER = 'https://drive.google.com/drive/folders/1tnWquMMxj94AMyxopayQf2tUpQNlaWxu';
  const STORAGE_KEY = 'ielts_gsc_done_v1';

  const CLASSES = [
    { num: 1, title: 'Using the Grammar Lessons', tag: 'Magoosh IELTS', id: '1MWSP6D3_2RQm1bV_aCMQg9UE684mrQss' },
    { num: 2, title: 'Parts of Speech', tag: 'Foundations', id: '1tMkFvI99eHRhECt_VrXnKI0-NBp43y1l' },
    { num: 3, title: 'Sentence Basics', tag: 'Structure', id: '1AK-zZkRHahNgNBSUwbQ9SMHfUYG3TXq4' },
    { num: 4, title: 'Punctuation Basics', tag: 'Accuracy', id: '12JYm6IYuaUWylXi6GK9J6qjPerIuy9jw' },
    { num: 5, title: 'Conjunctions', tag: 'Cohesion', id: '13exXuxu9fGHTmmOnp_qhIhI_o9rZ-rlh' },
    { num: 6, title: 'Complex Sentences', tag: 'Band 7+ Range', id: '1u6BRZFDhGsBYctLmqVxmMwc4zQM-03jT' },
    { num: 7, title: 'Basic Verb Tenses', tag: 'Tenses', id: '1n8akWNpyWHeUVeKAs1phefU8NGHXy2M_' },
    { num: 8, title: 'Perfect Tenses', tag: 'Tenses', id: '1UeOT4RT2K95X0mZrVS1owdWPwlPPrsfS' },
    { num: 9, title: 'Progressive or Continuous', tag: 'Tenses', id: '12d5Rsl0LBvPf_8jtXYnR8EVHmCg_Y4p8' },
    { num: 10, title: 'Modal Verbs', tag: 'Grammar Core', id: '1PnJ_Wdslegdlszl_rVzsJqACqbzQDfkv' },
    { num: 11, title: 'The Infinitive', tag: 'Verb Forms', id: '12FBE4uKA40Ihc5f4d34Gj9Db5ahNsvVv' },
    { num: 12, title: 'Passive vs. Active', tag: 'Voice', id: '15JA-Eomb_hPOFXQ4uARHNX9GwBQ1XJGm' },
    { num: 13, title: 'Adjective Clauses', tag: 'Clauses', id: '1FpX76b_z450Bv4iPwzqjzcBLvs-A_KSt' },
    { num: 14, title: 'Adverbial', tag: 'Clauses', id: '1x4Ata9y_CkcnUPChl3U_ADXa2xg2Wtk_' },
    { num: 15, title: 'Noun Clauses', tag: 'Clauses', id: '1jv5LzhEKwoipfPXouVx1xcyGmB5IEBD_' },
    { num: 16, title: 'Prepositional Phrases', tag: 'Phrases', id: '1rMfmFneAbY7b5odtiKNsFFGOQVhVLPmN' },
    { num: 17, title: 'Verbals', tag: 'Advanced', id: '15qrB4yXhDpfEW2dhb47SG09OvH7j2Q5k' },
    { num: 18, title: 'Infinitive Phrases', tag: 'Advanced', id: '1vRYax47_7WfB7Xwx6nj9p2lhpO9oqgxT' }
  ];

  function getDone() {
    try {
      const a = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (_) {
      return [];
    }
  }

  function saveDone(a) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(a)); } catch (_) {}
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function hideAllViews() {
    document.querySelectorAll('.view-screen').forEach(function (v) {
      v.classList.remove('active-view');
    });
  }

  function renderCards() {
    const grid = document.getElementById('gsc-cards-grid');
    if (!grid) return;
    const done = getDone();

    const pctEl = document.getElementById('gsc-progress-badge');
    if (pctEl) pctEl.textContent = `${done.length} / ${CLASSES.length} Classes Completed`;

    grid.innerHTML = CLASSES.map(function (c) {
      const numPad = String(c.num).padStart(2, '0');
      const isDone = done.includes(c.num);
      const url = `https://drive.google.com/drive/folders/${c.id}`;
      return `
        <article class="gb gsc-card${isDone ? ' is-done' : ''}">
          <div class="gsc-card-body">
            <div class="gsc-card-top">
              <span class="gsc-num">CLASS ${numPad}</span>
              <span class="gsc-tag">${esc(c.tag)}</span>
            </div>
            <h3>${esc(c.title)}</h3>
            <div class="gsc-card-foot">
              <a class="gsc-open-btn" href="${url}" target="_blank" rel="noopener noreferrer">Open Class &nearr;</a>
              <button type="button" class="gsc-done-btn${isDone ? ' active' : ''}" onclick="window.GrammarShortCourse.toggleDone(${c.num})" aria-pressed="${isDone ? 'true' : 'false'}">
                ${isDone ? '&#10003; Done' : 'Mark Done'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function open() {
    hideAllViews();
    const v = document.getElementById('grammar-short-course-view');
    if (v) v.classList.add('active-view');
    renderCards();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function backToGrammar() {
    hideAllViews();
    const v = document.getElementById('grammar-view');
    if (v) v.classList.add('active-view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleDone(num) {
    let done = getDone();
    if (done.includes(num)) done = done.filter(function (n) { return n !== num; });
    else done.push(num);
    saveDone(done);
    renderCards();
  }

  window.GrammarShortCourse = {
    open,
    backToGrammar,
    toggleDone,
    MASTER_FOLDER
  };
})();
