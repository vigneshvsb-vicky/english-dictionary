const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const errorDiv = document.getElementById('error');
const resultsDiv = document.getElementById('results');

function hideMessages() {
  loading.style.display = 'none';
  errorDiv.style.display = 'none';
  errorDiv.textContent = '';
}

function showError(message) {
  hideMessages();
  errorDiv.textContent = message;
  errorDiv.style.display = 'block';
  resultsDiv.innerHTML = '';
}

function showResults(data) {
  hideMessages();
  resultsDiv.innerHTML = '';

  data.forEach((entry) => {
    const wordTitle = entry.word;
    const phonetic = entry.phonetic || entry.phonetics?.find((p) => p.text)?.text || '';

    const entryEl = document.createElement('div');
    entryEl.className = 'word-entry';

    let html = `<div class="word-title">${wordTitle}</div>`;
    if (phonetic) html += `<div class="phonetic">${phonetic}</div>`;

    entry.meanings?.forEach((meaning) => {
      html += `<div class="meanings-title">${meaning.partOfSpeech}</div>`;
      meaning.definitions?.forEach((def, i) => {
        html += `
          <div class="definition">
            <div class="definition-text">${i + 1}. ${def.definition}</div>
            ${def.example ? `<div class="example">"${def.example}"</div>` : ''}
          </div>
        `;
      });
    });

    entryEl.innerHTML = html;
    resultsDiv.appendChild(entryEl);
  });
}

async function searchWord() {
  const word = searchInput.value.trim();

  if (!word) {
    showError('Please enter a word.');
    return;
  }

  loading.style.display = 'block';
  resultsDiv.innerHTML = '';

  try {
    const res = await fetch(`/api/word/${encodeURIComponent(word)}`);

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      if (res.status === 404 || errData.title === 'No Definitions Found') {
        showError(`No definition found for "${word}". Try another word.`);
      } else {
        showError(errData.error || 'Something went wrong. Try again.');
      }
      return;
    }

    const data = await res.json();
    showResults(Array.isArray(data) ? data : [data]);
  } catch (err) {
    showError('Could not connect to the server. Make sure it is running.');
  }
}

searchBtn.addEventListener('click', searchWord);

searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') searchWord();
});
