// ISI LINK WEBSITE ANDA DI SINI. Boleh lebih dari satu per divisi.
// Contoh: { nama: 'Nama Website', url: 'https://contoh.com' }
const PORTOFOLIO = {
  teknologi:  [{ nama: 'Website Teknologi, Software & IoT', url: '' }],
  kreatif:    [{ nama: 'Website Produksi Kreatif & Multimedia', url: '' }],
  percetakan: [{ nama: 'Website Percetakan & Dokumen Bisnis', url: 'https://rafkaprint.com/' }],
  olahraga:   [{ nama: 'Website Olahraga, Edukasi ', url: 'https://harahapswimming.com/' },
                { nama: 'Website Event', url: 'https://www.rajendrarenang.com/' }
  ],
            
};

const dialog = document.createElement('dialog');
dialog.className = 'porto';
dialog.setAttribute('aria-labelledby', 'porto-judul');
dialog.innerHTML = '<button class="tutup" aria-label="Tutup">×</button><h2 id="porto-judul"></h2><p></p><div></div>';
document.body.append(dialog);
dialog.querySelector('.tutup').onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };

function buka(card) {
  dialog.querySelector('h2').textContent = 'Portofolio ' + card.querySelector('h3').textContent;
  dialog.querySelector('p').textContent = card.querySelector('.body p').textContent;
  dialog.querySelector('div').replaceChildren(...PORTOFOLIO[card.id].map(item => {
    const el = document.createElement(item.url ? 'a' : 'span');
    el.textContent = item.url ? 'Kunjungi ' + item.nama : item.nama + ' (segera hadir)';
    if (item.url) {
      el.className = 'btn';
      el.href = item.url;
      el.target = '_blank';
      el.rel = 'noopener';
    }
    return el;
  }));
  dialog.showModal();
}

document.querySelectorAll('.card').forEach(card => {
  const tombol = document.createElement('button');
  tombol.className = 'btn lihat';
  tombol.textContent = 'Lihat Portofolio';
  card.querySelector('.body p').after(tombol);
  card.addEventListener('click', e => { if (!e.target.closest('a')) buka(card); });
});
