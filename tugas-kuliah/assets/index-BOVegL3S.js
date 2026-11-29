(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`Manajemen Tugas Kuliah`,t=`1.0.0`,n=100,r=!1,i=null;function a(e,t){return e.filter(t)}var o=`daftar_tugas_kuliah_rasky`,s=[{id:1,judul:`Tugas Pertemuan 6: Git, npm, TypeScript, dan Vite`,mataKuliah:`Pengembangan Aplikasi Web`,deadline:`2026-11-30`,status:`Belum Selesai`,selesai:!1},{id:2,judul:`Perancangan Basis Data dan Normalisasi`,mataKuliah:`Sistem Basis Data`,deadline:`2026-12-03`,status:`Selesai`,selesai:!0}];function c(){let e=localStorage.getItem(o);if(!e)return[...s];try{return JSON.parse(e)}catch{return[...s]}}var l=c(),u=`Semua`;function d(){localStorage.setItem(o,JSON.stringify(l))}function f(e){let t=document.createElement(`div`);return t.textContent=e,t.innerHTML}function p(){let o=document.querySelector(`#app`);if(!o)return;let s=u===`Semua`?l:a(l,e=>e.status===u),c=a(l,e=>e.selesai).length,d=r?l.find(e=>e.id===i):void 0;o.innerHTML=`
    <main class="container">
      <header class="header">
        <div>
          <h1>${f(e)}</h1>
          <p class="subtitle">Rasky Athoillah Sudiyana Putra (1247050009)</p>
        </div>
        <span class="badge-version">v${f(t)}</span>
      </header>

      <section class="card form-card">
        <h2>${r?`Edit Tugas Kuliah`:`Tambah Tugas Baru`}</h2>
        <form id="tugas-form">
          <div class="form-grid">
            <div class="form-group">
              <label for="judul">Judul Tugas</label>
              <input
                type="text"
                id="judul"
                maxlength="${n}"
                placeholder="Contoh: Membuat REST API dengan Express"
                value="${d?f(d.judul):``}"
                required
              />
            </div>
            <div class="form-group">
              <label for="mata-kuliah">Mata Kuliah</label>
              <input
                type="text"
                id="mata-kuliah"
                placeholder="Contoh: Pengembangan Aplikasi Web"
                value="${d?f(d.mataKuliah):``}"
                required
              />
            </div>
            <div class="form-group">
              <label for="deadline">Deadline</label>
              <input
                type="date"
                id="deadline"
                value="${d?d.deadline:``}"
                required
              />
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">
              ${r?`Simpan Perubahan`:`+ Tambah Tugas`}
            </button>
            ${r?`<button type="button" id="btn-batal" class="btn btn-secondary">Batal</button>`:``}
          </div>
        </form>
      </section>

      <section class="toolbar">
        <div class="filter-group">
          ${[`Semua`,`Belum Selesai`,`Selesai`].map(e=>`
              <button
                type="button"
                class="btn-filter ${u===e?`active`:``}"
                data-filter="${e}"
              >
                ${e}
              </button>
            `).join(``)}
        </div>
        <p class="counter">Selesai: <strong>${c}</strong> / ${l.length}</p>
      </section>

      <section class="task-list">
        ${s.length===0?`<p class="empty-state">Tidak ada tugas pada kategori ini.</p>`:s.map(e=>`
                  <article class="card task-item ${e.selesai?`done`:``}">
                    <div class="task-info">
                      <div class="task-top">
                        <span class="status-pill ${e.selesai?`status-done`:`status-pending`}">
                          ${e.status}
                        </span>
                        <span class="deadline">Deadline: ${f(e.deadline)}</span>
                      </div>
                      <h3>${f(e.judul)}</h3>
                      <p class="matkul">${f(e.mataKuliah)}</p>
                    </div>
                    <div class="task-actions">
                      <button type="button" class="btn btn-toggle" data-toggle="${e.id}">
                        ${e.selesai?`Tandai Belum`:`Tandai Selesai`}
                      </button>
                      <button type="button" class="btn btn-edit" data-edit="${e.id}">
                        Edit
                      </button>
                      <button type="button" class="btn btn-delete" data-delete="${e.id}">
                        Hapus
                      </button>
                    </div>
                  </article>
                `).join(``)}
      </section>
    </main>
  `,m()}function m(){document.querySelector(`#tugas-form`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=document.querySelector(`#judul`),n=document.querySelector(`#mata-kuliah`),a=document.querySelector(`#deadline`);if(!t||!n||!a)return;let o=t.value.trim(),s=n.value.trim(),c=a.value;o&&s&&c&&(r&&i!==null?(l=l.map(e=>e.id===i?{...e,judul:o,mataKuliah:s,deadline:c}:e),r=!1,i=null):l=[{id:Date.now(),judul:o,mataKuliah:s,deadline:c,status:`Belum Selesai`,selesai:!1},...l],d(),p())}),document.querySelector(`#btn-batal`)?.addEventListener(`click`,()=>{r=!1,i=null,p()}),document.querySelectorAll(`[data-filter]`).forEach(e=>{e.addEventListener(`click`,()=>{u=e.dataset.filter||`Semua`,p()})}),document.querySelectorAll(`[data-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.toggle);l=l.map(e=>{if(e.id!==t)return e;let n=!e.selesai;return{...e,selesai:n,status:n?`Selesai`:`Belum Selesai`}}),d(),p()})}),document.querySelectorAll(`[data-edit]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.edit);r=!0,i=t,p()})}),document.querySelectorAll(`[data-delete]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.delete);l=a(l,e=>e.id!==t),i===t&&(r=!1,i=null),d(),p()})})}p();