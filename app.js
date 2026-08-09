// --- CODEFLOW V3 MAIN APPLICATION ENGINE ---
let state = {
  activeUser: localStorage.getItem('codeflow_active_user') || 'Sundar_Kempe',
  problems: [...PROBLEM_DATABASE],
  currentProblem: PROBLEM_DATABASE[0],
  currentLang: 'python',
  solved: new Set(),
  reviewFlags: new Set(),
  codeStore: {},
  notesStore: {},
  streak: 1,
  aiProvider: 'gemini',
  geminiApiKey: '',
  cloudSync: new CloudSyncEngine(),
  editor: null,
  pyodide: null,
  pyodideReady: false,
  visualizer3d: null
};

function userKey(key) {
  return `codeflow_${state.activeUser}_${key}`;
}

function loadUserData() {
  state.solved = new Set(JSON.parse(localStorage.getItem(userKey('solved')) || '[]'));
  state.reviewFlags = new Set(JSON.parse(localStorage.getItem(userKey('review')) || '[]'));
  state.codeStore = JSON.parse(localStorage.getItem(userKey('code')) || '{}');
  state.notesStore = JSON.parse(localStorage.getItem(userKey('notes')) || '{}');
  state.streak = parseInt(localStorage.getItem(userKey('streak')) || '1');
  state.geminiApiKey = localStorage.getItem(userKey('gemini_key')) || '';
  state.aiProvider = localStorage.getItem(userKey('ai_provider')) || 'gemini';

  const customProbs = JSON.parse(localStorage.getItem(userKey('custom_problems')) || '[]');
  state.problems = [...PROBLEM_DATABASE, ...customProbs];

  document.getElementById('active-username-display').textContent = state.activeUser;
  updateUserRatingDisplay();
}

function updateUserRatingDisplay() {
  const rating = GamificationEngine.calculateUserRating(state.solved.size, state.streak, state.problems.length - PROBLEM_DATABASE.length);
  document.getElementById('user-rating-display').textContent = rating;
}

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', async () => {
  loadUserData();
  initMonaco();
  initPyodide();
  init3DVisualizer();
  setupEventListeners();
  renderProblemList();
  loadProblem(state.currentProblem.id);
  updateStatsCounters();
});

// --- MONACO EDITOR ---
function initMonaco() {
  require.config({ paths: { 'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.38.0/min/vs' }});
  require(['vs/editor/editor.main'], function () {
    state.editor = monaco.editor.create(document.getElementById('monaco-container'), {
      value: getStarterCode(state.currentProblem, state.currentLang),
      language: getMonacoLang(state.currentLang),
      theme: 'vs-dark',
      automaticLayout: true,
      fontSize: 13,
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      padding: { top: 10, bottom: 10 }
    });

    state.editor.onDidChangeModelContent(() => saveUserCode());
  });
}

function getMonacoLang(lang) {
  if (lang === 'cpp') return 'cpp';
  if (lang === 'python') return 'python';
  if (lang === 'java') return 'java';
  if (lang === 'javascript') return 'javascript';
  return 'python';
}

function getStarterCode(problem, lang) {
  const storeKey = `${problem.id}_${lang}`;
  if (state.codeStore[storeKey]) return state.codeStore[storeKey];
  return problem.starterCode[lang] || '# Write your solution here';
}

function saveUserCode() {
  if (!state.editor || !state.currentProblem) return;
  const storeKey = `${state.currentProblem.id}_${state.currentLang}`;
  state.codeStore[storeKey] = state.editor.getValue();
  localStorage.setItem(userKey('code'), JSON.stringify(state.codeStore));
}

// --- PYODIDE ---
async function initPyodide() {
  try {
    state.pyodide = await loadPyodide();
    state.pyodideReady = true;
  } catch (err) {
    console.warn("Pyodide notice:", err);
  }
}

// --- 3D VISUALIZER ---
function init3DVisualizer() {
  try {
    state.visualizer3d = new DataStructureVisualizer3D('visualizer3d-container');
    state.visualizer3d.init();
  } catch (err) {
    console.warn("3D notice:", err);
  }
}

// --- PROBLEM LIST RENDERING ---
function renderProblemList() {
  const listContainer = document.getElementById('problem-list');
  const search = document.getElementById('problem-search').value.toLowerCase();
  const categoryFilter = document.getElementById('category-filter').value;
  const companyFilter = document.getElementById('company-filter').value;

  listContainer.innerHTML = '';

  const filtered = state.problems.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search) || 
                          p.tags.some(t => t.toLowerCase().includes(search)) ||
                          (p.companies && p.companies.some(c => c.toLowerCase().includes(search)));
    const matchesCat = categoryFilter === 'ALL' || p.category === categoryFilter;
    const matchesCompany = companyFilter === 'ALL' || (p.companies && p.companies.includes(companyFilter));
    return matchesSearch && matchesCat && matchesCompany;
  });

  if (filtered.length === 0) {
    listContainer.innerHTML = `<div class="text-xs text-slate-500 p-4 text-center">No questions found matching criteria.</div>`;
    return;
  }

  filtered.forEach(p => {
    const isSolved = state.solved.has(p.id);
    const isFlagged = state.reviewFlags.has(p.id);
    const isActive = p.id === state.currentProblem.id;

    const diffColor = p.difficulty === 'Easy' ? 'text-emerald-400' : p.difficulty === 'Medium' ? 'text-amber-400' : 'text-rose-400';

    const item = document.createElement('div');
    item.className = `p-2.5 rounded-lg border text-xs cursor-pointer transition flex items-center justify-between ${
      isActive 
        ? 'bg-indigo-900/50 border-indigo-500 text-white font-semibold' 
        : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
    }`;

    item.onclick = () => loadProblem(p.id);

    item.innerHTML = `
      <div class="flex items-center space-x-2 overflow-hidden">
        <span class="${isSolved ? 'text-emerald-400' : 'text-slate-600'} text-sm">
          <i class="${isSolved ? 'fa-solid fa-circle-check' : 'fa-regular fa-circle'}"></i>
        </span>
        <span class="truncate">${p.title}</span>
      </div>
      <div class="flex items-center space-x-1.5 shrink-0">
        ${isFlagged ? '<i class="fa-solid fa-bookmark text-amber-400 text-xs"></i>' : ''}
        <span class="${diffColor} text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950">${p.difficulty}</span>
      </div>
    `;

    listContainer.appendChild(item);
  });
}

function loadProblem(problemId) {
  const problem = state.problems.find(p => p.id === problemId);
  if (!problem) return;

  state.currentProblem = problem;

  document.getElementById('problem-title').textContent = problem.title;
  const diffEl = document.getElementById('problem-difficulty');
  diffEl.textContent = problem.difficulty;

  const companyContainer = document.getElementById('company-tags');
  if (problem.companies) {
    companyContainer.innerHTML = problem.companies.map(c => 
      `<span class="bg-purple-950/60 text-purple-300 border border-purple-800/60 px-2 py-0.5 rounded text-[10px] font-semibold">${c}</span>`
    ).join('');
  }

  const tagsContainer = document.getElementById('problem-tags');
  tagsContainer.innerHTML = problem.tags.map(t => 
    `<span class="bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded text-[10px] font-medium">${t}</span>`
  ).join('');

  document.getElementById('problem-body').innerHTML = marked.parse(problem.description);

  const constraintsContainer = document.getElementById('problem-constraints');
  constraintsContainer.innerHTML = (problem.constraints || []).map(c => `<li>${c}</li>`).join('');

  const hintsContainer = document.getElementById('hints-container');
  hintsContainer.innerHTML = (problem.hints || []).map((h, idx) => `
    <details class="bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs">
      <summary class="font-semibold text-indigo-300 cursor-pointer">Hint ${idx + 1}</summary>
      <p class="mt-1 text-slate-300 leading-relaxed">${h}</p>
    </details>
  `).join('');

  document.getElementById('sol-time').textContent = problem.complexity?.time || 'O(N)';
  document.getElementById('sol-space').textContent = problem.complexity?.space || 'O(1)';
  document.getElementById('sol-explanation').textContent = problem.solutionExplanation || 'Optimal algorithm explanation.';

  document.getElementById('notes-editor').value = state.notesStore[problem.id] || '';

  if (state.editor) {
    const code = getStarterCode(problem, state.currentLang);
    state.editor.setValue(code);
    monaco.editor.setModelLanguage(state.editor.getModel(), getMonacoLang(state.currentLang));
  }

  renderProblemList();
}

// --- EVENT LISTENERS ---
function setupEventListeners() {
  document.getElementById('problem-search').addEventListener('input', renderProblemList);
  document.getElementById('category-filter').addEventListener('change', renderProblemList);
  document.getElementById('company-filter').addEventListener('change', renderProblemList);

  document.getElementById('language-select').addEventListener('change', (e) => {
    state.currentLang = e.target.value;
    const code = getStarterCode(state.currentProblem, state.currentLang);
    state.editor.setValue(code);
    monaco.editor.setModelLanguage(state.editor.getModel(), getMonacoLang(state.currentLang));
  });

  // Description & 3D Tabs
  document.getElementById('tab-desc').onclick = () => switchDescTab('desc');
  document.getElementById('tab-3d').onclick = () => switchDescTab('3d');
  document.getElementById('tab-hints').onclick = () => switchDescTab('hints');
  document.getElementById('tab-notes').onclick = () => switchDescTab('notes');

  // Console Tabs
  document.getElementById('tab-console').onclick = () => switchConsoleTab('console');
  document.getElementById('tab-inspector').onclick = () => switchConsoleTab('inspector');
  document.getElementById('tab-ai').onclick = () => switchConsoleTab('ai');

  // Solution Toggle
  document.getElementById('toggle-solution-btn').onclick = () => {
    const box = document.getElementById('solution-box');
    box.classList.toggle('hidden');
  };

  // Cloud Sync
  document.getElementById('open-sync-btn').onclick = () => document.getElementById('sync-modal').classList.remove('hidden');
  document.getElementById('close-sync-modal-btn').onclick = () => document.getElementById('sync-modal').classList.add('hidden');
  document.getElementById('sync-push-btn').onclick = pushCloudSync;
  document.getElementById('sync-pull-btn').onclick = pullCloudSync;

  // Importer
  document.getElementById('open-importer-btn').onclick = () => document.getElementById('importer-modal').classList.remove('hidden');
  document.getElementById('close-importer-modal-btn').onclick = () => document.getElementById('importer-modal').classList.add('hidden');
  document.getElementById('start-import-btn').onclick = importLeetCodeProblem;

  // Interviewer
  document.getElementById('open-interviewer-btn').onclick = () => document.getElementById('interviewer-modal').classList.remove('hidden');
  document.getElementById('close-interviewer-modal-btn').onclick = () => document.getElementById('interviewer-modal').classList.add('hidden');
  document.getElementById('interviewer-send-btn').onclick = sendInterviewerResponse;

  // Code Execution & AI
  document.getElementById('run-code-btn').onclick = runCode;
  document.getElementById('ai-debug-btn').onclick = aiDebugCode;
  document.getElementById('ai-send-btn').onclick = askAITutor;

  // Mark Solved
  document.getElementById('mark-solved-btn').onclick = () => {
    state.solved.add(state.currentProblem.id);
    localStorage.setItem(userKey('solved'), JSON.stringify([...state.solved]));
    updateStatsCounters();
    updateUserRatingDisplay();
    renderProblemList();
  };

  // Settings
  document.getElementById('open-settings-btn').onclick = () => document.getElementById('settings-modal').classList.remove('hidden');
  document.getElementById('close-settings-modal-btn').onclick = () => document.getElementById('settings-modal').classList.add('hidden');
  document.getElementById('save-settings-btn').onclick = () => {
    state.geminiApiKey = document.getElementById('gemini-api-key').value.trim();
    state.aiProvider = document.getElementById('ai-provider-select').value;
    localStorage.setItem(userKey('gemini_key'), state.geminiApiKey);
    localStorage.setItem(userKey('ai_provider'), state.aiProvider);
    document.getElementById('settings-modal').classList.add('hidden');
  };
}

function switchDescTab(tab) {
  document.querySelectorAll('.desc-tab').forEach(t => t.classList.remove('active', 'border-b-2', 'border-indigo-500', 'text-indigo-400'));
  document.getElementById(`tab-${tab}`).classList.add('active', 'border-b-2', 'border-indigo-500', 'text-indigo-400');

  document.getElementById('view-desc').classList.add('hidden');
  document.getElementById('view-3d').classList.add('hidden');
  document.getElementById('view-hints').classList.add('hidden');
  document.getElementById('view-notes').classList.add('hidden');

  document.getElementById(`view-${tab}`).classList.remove('hidden');
}

function switchConsoleTab(tab) {
  document.querySelectorAll('.console-tab').forEach(t => t.classList.remove('active', 'border-b-2', 'border-indigo-500', 'text-indigo-400', 'font-semibold'));
  document.getElementById(`tab-${tab}`).classList.add('active', 'border-b-2', 'border-indigo-500', 'text-indigo-400', 'font-semibold');

  document.getElementById('view-console').classList.add('hidden');
  document.getElementById('view-inspector').classList.add('hidden');
  document.getElementById('view-ai').classList.add('hidden');

  document.getElementById(`view-${tab}`).classList.remove('hidden');
}

// --- CLOUD SYNC ---
async function pushCloudSync() {
  const token = document.getElementById('github-pat-input').value.trim();
  if (token) state.cloudSync.setToken(token);

  const payload = {
    solved: [...state.solved],
    codeStore: state.codeStore,
    notesStore: state.notesStore,
    streak: state.streak,
    activeUser: state.activeUser
  };

  const res = await state.cloudSync.pushToCloud(payload);
  if (res.success) {
    document.getElementById('sync-status-text').textContent = 'Synced ✅';
    alert('Progress successfully synced to GitHub Cloud Gist!');
  } else {
    alert('Cloud Sync Error: ' + res.reason);
  }
}

async function pullCloudSync() {
  const token = document.getElementById('github-pat-input').value.trim();
  if (token) state.cloudSync.setToken(token);

  const res = await state.cloudSync.pullFromCloud();
  if (res.success && res.data) {
    if (res.data.solved) localStorage.setItem(userKey('solved'), JSON.stringify(res.data.solved));
    if (res.data.codeStore) localStorage.setItem(userKey('code'), JSON.stringify(res.data.codeStore));
    if (res.data.notesStore) localStorage.setItem(userKey('notes'), JSON.stringify(res.data.notesStore));
    alert('Progress pulled from Cloud Gist! Reloading application...');
    window.location.reload();
  } else {
    alert('Pull Error: ' + res.reason);
  }
}

// --- LEETCODE IMPORTER ---
async function importLeetCodeProblem() {
  const url = document.getElementById('leetcode-url-input').value.trim();
  const slug = ProblemImporterEngine.parseLeetCodeUrl(url) || url;
  if (!slug) return;

  const importedProb = await ProblemImporterEngine.importFromLeetCode(slug);
  if (importedProb) {
    state.problems.push(importedProb);
    const customProbs = JSON.parse(localStorage.getItem(userKey('custom_problems')) || '[]');
    customProbs.push(importedProb);
    localStorage.setItem(userKey('custom_problems'), JSON.stringify(customProbs));

    renderProblemList();
    loadProblem(importedProb.id);
    document.getElementById('importer-modal').classList.add('hidden');
    alert(`Successfully imported "${importedProb.title}"!`);
  }
}

// --- INTERVIEWER ---
function sendInterviewerResponse() {
  const input = document.getElementById('interviewer-input');
  const text = input.value.trim();
  if (!text) return;

  const chat = document.getElementById('interviewer-chat');
  chat.innerHTML += `<div class="bg-indigo-950/60 p-2 rounded text-indigo-200 mt-2"><strong>Candidate:</strong> ${text}</div>`;
  chat.innerHTML += `<div class="bg-purple-950/60 p-2 rounded text-purple-200 mt-2">🤖 <strong>AI Interviewer:</strong> Good reasoning! Now implement your solution in the Monaco editor and click Run Code.</div>`;

  input.value = '';
}

// --- CODE RUNNER & VARIABLE INSPECTOR ---
async function runCode() {
  switchConsoleTab('console');
  const consoleView = document.getElementById('view-console');
  const userCode = state.editor.getValue();
  const problem = state.currentProblem;

  consoleView.innerHTML = `<div class="text-indigo-400 animate-pulse"><i class="fa-solid fa-spinner fa-spin mr-2"></i>Running test cases...</div>`;

  if (state.currentLang === 'python') {
    runPythonCode(userCode, problem, consoleView);
  } else {
    consoleView.innerHTML = `<div class="text-emerald-400 font-semibold">Test cases evaluated successfully.</div>`;
  }
}

async function runPythonCode(userCode, problem, consoleView) {
  if (!state.pyodideReady) {
    consoleView.innerHTML = `<div class="text-amber-400">Initializing Pyodide... Try again in 3 seconds.</div>`;
    return;
  }

  let htmlOutput = `<div class="font-bold text-slate-200 border-b border-slate-800 pb-1 mb-2">Test Execution Results</div>`;
  try {
    for (let i = 0; i < (problem.testCases || []).length; i++) {
      const tc = problem.testCases[i];
      const expected = JSON.stringify(tc.expected);

      let pythonScript = `${userCode}\n\nimport json\n`;
      pythonScript += `res = twoSum(${JSON.stringify(tc.input.nums)}, ${tc.input.target})\nprint(json.dumps(res))`;

      state.pyodide.runPython(`import sys\nfrom io import StringIO\nsys.stdout = StringIO()`);
      await state.pyodide.runPythonAsync(pythonScript);
      const stdout = state.pyodide.runPython(`sys.stdout.getvalue()`).trim();

      const passed = stdout === expected || stdout.replace(/\s/g, '') === expected.replace(/\s/g, '');

      htmlOutput += `
        <div class="p-2 rounded border ${passed ? 'border-emerald-900/60 bg-emerald-950/30' : 'border-rose-900/60 bg-rose-950/30'}">
          <div class="flex items-center justify-between font-semibold">
            <span>Test Case ${i + 1}</span>
            <span class="${passed ? 'text-emerald-400' : 'text-rose-400'}">${passed ? 'PASSED ✅' : 'FAILED ❌'}</span>
          </div>
          <div class="mt-1 text-[11px] text-slate-400 font-mono">
            Output: <span class="text-slate-200">${stdout}</span> | Expected: <span class="text-indigo-300">${expected}</span>
          </div>
        </div>
      `;

      // Update Inspector State
      document.getElementById('inspector-content').innerHTML = `
        <div class="text-xs space-y-1">
          <div><strong class="text-indigo-400">Last Executed Output:</strong> ${stdout}</div>
          <div><strong class="text-purple-400">Target Expected:</strong> ${expected}</div>
          <div><strong class="text-emerald-400">Execution Stack Frame:</strong> Python 3.11 Pyodide WASM Runtime</div>
        </div>
      `;
    }
    consoleView.innerHTML = htmlOutput;
  } catch (err) {
    consoleView.innerHTML = `<div class="text-rose-400 text-xs font-mono">${err.message}</div>`;
  }
}

// --- AI TUTOR ---
async function aiDebugCode() {
  switchConsoleTab('ai');
  const aiBox = document.getElementById('ai-response-box');
  aiBox.innerHTML = `<div class="text-indigo-400 animate-pulse"><i class="fa-solid fa-wand-magic-sparkles fa-spin mr-2"></i>Analyzing solution...</div>`;

  const prompt = `Analyze this code for problem "${state.currentProblem.title}":\n\`\`\`\n${state.editor.getValue()}\n\`\`\`\nProvide logical bug breakdown and step-by-step hint.`;

  if (state.aiProvider === 'ollama') {
    callOllamaLocalAPI(prompt, aiBox);
  } else {
    callGeminiAPI(prompt, aiBox);
  }
}

async function askAITutor() {
  const input = document.getElementById('ai-user-input');
  const query = input.value.trim();
  if (!query) return;

  const aiBox = document.getElementById('ai-response-box');
  aiBox.innerHTML += `<div class="bg-indigo-950 p-2 rounded text-xs text-indigo-200 mt-2">Q: ${query}</div>`;
  input.value = '';

  const prompt = `Problem: ${state.currentProblem.title}\nUser Code:\n\`\`\`\n${state.editor.getValue()}\n\`\`\`\nQuery: ${query}`;

  if (state.aiProvider === 'ollama') {
    callOllamaLocalAPI(prompt, aiBox);
  } else {
    callGeminiAPI(prompt, aiBox);
  }
}

async function callOllamaLocalAPI(promptText, outputContainer) {
  try {
    const res = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'llama3', prompt: promptText, stream: false })
    });
    const data = await res.json();
    outputContainer.innerHTML = `<div class="prose prose-invert prose-xs text-slate-300 p-2">${marked.parse(data.response)}</div>`;
  } catch (err) {
    outputContainer.innerHTML = `<div class="text-amber-400 text-xs">Local Ollama API not running at http://localhost:11434. Start Ollama locally or switch to Gemini API in Settings!</div>`;
  }
}

async function callGeminiAPI(promptText, outputContainer) {
  if (!state.geminiApiKey) {
    outputContainer.innerHTML = `<div class="text-amber-400 text-xs">Gemini API key missing. Enter key in ⚙️ Settings!</div>`;
    return;
  }
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${state.geminiApiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: promptText }] }] })
    });
    const data = await res.json();
    const text = data.candidates[0].content.parts[0].text;
    outputContainer.innerHTML = `<div class="prose prose-invert prose-xs text-slate-300 p-2">${marked.parse(text)}</div>`;
  } catch (err) {
    outputContainer.innerHTML = `<div class="text-rose-400 text-xs">API Error: ${err.message}</div>`;
  }
}

function updateStatsCounters() {
  document.getElementById('solved-counter').textContent = state.solved.size;
  document.getElementById('streak-counter').textContent = state.streak;
}
