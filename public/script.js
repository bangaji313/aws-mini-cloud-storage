// Semua komentar dan pesan dalam Bahasa Indonesia yang baku (PUEBI/KBBI)

const apiBase = '/api/files';

const fileInput = document.getElementById('fileInput');
const fileLabel = document.getElementById('fileLabel');
const uploadBtn = document.getElementById('uploadBtn');
const uploadStatus = document.getElementById('uploadStatus');
const filesBody = document.getElementById('filesBody');

let selectedFile = null;

// Tampilkan nama file yang dipilih
fileInput.addEventListener('change', (e) => {
  selectedFile = e.target.files[0] || null;
  fileLabel.textContent = selectedFile ? selectedFile.name : 'Pilih Berkas';
});

// Fetch dan render daftar file
async function fetchFiles() {
  try {
    const res = await fetch(apiBase + '/');
    if (!res.ok) throw new Error('Gagal mengambil daftar berkas');
    const files = await res.json();

    filesBody.innerHTML = '';
    if (!files || files.length === 0) {
      filesBody.innerHTML = '<tr><td colspan="4" class="px-6 py-4 text-center text-sm text-gray-500">Belum ada berkas.</td></tr>';
      return;
    }

    for (const f of files) {
      const tr = document.createElement('tr');

      const nameTd = document.createElement('td');
      nameTd.className = 'px-6 py-4 whitespace-nowrap text-sm text-gray-900';
      nameTd.textContent = f.file_name;

      const sizeTd = document.createElement('td');
      sizeTd.className = 'px-6 py-4 whitespace-nowrap text-sm text-gray-500';
      sizeTd.textContent = f.file_size;

      const dateTd = document.createElement('td');
      dateTd.className = 'px-6 py-4 whitespace-nowrap text-sm text-gray-500';
      const d = new Date(f.upload_date);
      dateTd.textContent = d.toLocaleString();

      const actionsTd = document.createElement('td');
      actionsTd.className = 'px-6 py-4 whitespace-nowrap text-sm text-gray-500';

      const dlBtn = document.createElement('button');
      dlBtn.className = 'mr-2 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700';
      dlBtn.textContent = 'Download';
      dlBtn.addEventListener('click', () => {
        // Buka URL file di tab baru
        window.open(f.file_url, '_blank');
      });

      const delBtn = document.createElement('button');
      delBtn.className = 'px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700';
      delBtn.textContent = 'Hapus';
      delBtn.addEventListener('click', async () => {
        if (!confirm('Yakin ingin menghapus berkas ini?')) return;
        await deleteFile(f.id);
      });

      actionsTd.appendChild(dlBtn);
      actionsTd.appendChild(delBtn);

      tr.appendChild(nameTd);
      tr.appendChild(sizeTd);
      tr.appendChild(dateTd);
      tr.appendChild(actionsTd);

      filesBody.appendChild(tr);
    }
  } catch (err) {
    alert('Terjadi kesalahan saat mengambil daftar berkas.');
    console.error(err);
  }
}

// Upload file ke API
uploadBtn.addEventListener('click', async () => {
  try {
    if (!selectedFile) {
      alert('Silakan pilih berkas terlebih dahulu.');
      return;
    }

    uploadStatus.textContent = 'Mengunggah...';
    uploadBtn.disabled = true;

    const form = new FormData();
    form.append('file', selectedFile);

    const res = await fetch(apiBase + '/upload', {
      method: 'POST',
      body: form,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      alert('Gagal mengunggah: ' + (err.message || res.statusText));
      return;
    }

    alert('Berkas berhasil diunggah.');
    // Reset input
    fileInput.value = '';
    fileLabel.textContent = 'Pilih Berkas';
    selectedFile = null;

    // Refresh daftar
    await fetchFiles();
  } catch (err) {
    console.error(err);
    alert('Terjadi kesalahan saat mengunggah berkas.');
  } finally {
    uploadStatus.textContent = '';
    uploadBtn.disabled = false;
  }
});

// Hapus file
async function deleteFile(id) {
  try {
    const res = await fetch(apiBase + '/' + id, { method: 'DELETE' });
    if (!res.ok) throw new Error('Gagal menghapus berkas');
    alert('Berkas berhasil dihapus.');
    await fetchFiles();
  } catch (err) {
    console.error(err);
    alert('Terjadi kesalahan saat menghapus berkas.');
  }
}

// Inisialisasi halaman
fetchFiles();

