// Tiny state with localStorage
const key = {
  notes: 'miniapp_notes',
  todos: 'miniapp_todos',
  feeds: 'miniapp_feeds'
};
const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));

function load(keyName, fallback=[]) {
  try { return JSON.parse(localStorage.getItem(keyName)) || fallback; } catch(e){ return fallback; }
}
function save(keyName, data) { localStorage.setItem(keyName, JSON.stringify(data)); }

function renderNotes() {
  const notes = load(key.notes);
  const list = $('#notesList');
  list.innerHTML = '';
  notes.forEach((n, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${n.text}</span><button data-i='${i}' class='delNote'>Elimina</button>`;
    list.appendChild(li);
  });
}
function renderTodos() {
  const todos = load(key.todos);
  const list = $('#todoList');
  list.innerHTML = '';
  todos.forEach((t, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span ${t.done ? "class='muted'" : ""}>${t.text}</span>
      <div>
        <button data-i='${i}' class='toggleTodo'>${t.done ? "Ripristina" : "Fatto"}</button>
        <button data-i='${i}' class='delTodo'>Elimina</button>
      </div>`;
    list.appendChild(li);
  });
}
function renderFeeds() {
  const feeds = load(key.feeds);
  const list = $('#feedList');
  list.innerHTML = '';
  feeds.sort((a,b)=> new Date(b.time)-new Date(a.time));
  feeds.forEach((f, i) => {
    const when = new Date(f.time);
    const pretty = when.toLocaleString([], {hour: '2-digit', minute: '2-digit', day:'2-digit', month:'2-digit'});
    const li = document.createElement('li');
    li.innerHTML = `<span>${f.amount} ml · ${pretty}</span><button data-i='${i}' class='delFeed'>Elimina</button>`;
    list.appendChild(li);
  });
}

// Tabs
$$('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const id = btn.dataset.tab;
    $$('.panel').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  });
});

// Notes
$('#addNote').addEventListener('click', () => {
  const text = $('#noteInput').value.trim();
  if(!text) return;
  const notes = load(key.notes);
  notes.unshift({text, at: Date.now()});
  save(key.notes, notes);
  $('#noteInput').value = '';
  renderNotes();
});
$('#notesList').addEventListener('click', (e)=>{
  if(e.target.classList.contains('delNote')){
    const i = +e.target.dataset.i;
    const notes = load(key.notes);
    notes.splice(i,1);
    save(key.notes, notes);
    renderNotes();
  }
});

// Todos
$('#addTodo').addEventListener('click', () => {
  const text = $('#todoInput').value.trim();
  if(!text) return;
  const todos = load(key.todos);
  todos.unshift({text, done:false});
  save(key.todos, todos);
  $('#todoInput').value = '';
  renderTodos();
});
$('#todoList').addEventListener('click', (e)=>{
  const i = +e.target.dataset.i;
  if(e.target.classList.contains('delTodo')){
    const todos = load(key.todos);
    todos.splice(i,1);
    save(key.todos, todos);
    renderTodos();
  }
  if(e.target.classList.contains('toggleTodo')){
    const todos = load(key.todos);
    todos[i].done = !todos[i].done;
    save(key.todos, todos);
    renderTodos();
  }
});

// Feeding
$('#addFeed').addEventListener('click', () => {
  const amount = parseInt($('#feedAmount').value,10);
  const time = $('#feedTime').value || new Date().toISOString();
  if(!amount || amount <= 0) return;
  const feeds = load(key.feeds);
  feeds.unshift({amount, time});
  save(key.feeds, feeds);
  $('#feedAmount').value='';
  $('#feedTime').value='';
  renderFeeds();
});
$('#feedList').addEventListener('click', (e)=>{
  if(e.target.classList.contains('delFeed')){
    const i = +e.target.dataset.i;
    const feeds = load(key.feeds);
    feeds.splice(i,1);
    save(key.feeds, feeds);
    renderFeeds();
  }
});

// Initial render
renderNotes();
renderTodos();
renderFeeds();
