// ToDo・きげん・天気を管理するプログラム

const STORAGE_KEY = 'class-todo-items-v1';
const DAILY_KEY = 'deep-sea-todo-daily-v1';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const emptyMessage = document.getElementById('empty-message');

const moodSelect = document.getElementById('mood-select');
const weatherInput = document.getElementById('weather-input');

const congratsMessage = document.getElementById('congrats-message');
const congratsText = document.getElementById('congrats-text');

let todos = loadTodos();

loadDailyInfo();
render();

// ToDoを追加する
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  todos.push({
    id: crypto.randomUUID(),
    text: text,
    completed: false
  });

  input.value = '';
  saveAndRender();
  input.focus();
});

// ToDoを読み込む
function loadTodos() {
  try {
    const stored = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    );

    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

// ToDoを保存する
function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  render();
}

// きげんと天気を読み込む
function loadDailyInfo() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(DAILY_KEY) || '{}'
    );

    if (saved.mood) {
      moodSelect.value = saved.mood;
    }

    if (saved.weather) {
      weatherInput.value = saved.weather;
    }
  } catch {
    // 保存データが読み込めない場合は初期状態にする
  }
}

// きげんと天気を保存する
function saveDailyInfo() {
  const dailyInfo = {
    mood: moodSelect.value,
    weather: weatherInput.value
  };

  localStorage.setItem(DAILY_KEY, JSON.stringify(dailyInfo));
}

moodSelect.addEventListener('change', saveDailyInfo);
weatherInput.addEventListener('input', saveDailyInfo);

// ToDoを画面に表示する
function render() {
  list.replaceChildren();

  for (const todo of todos) {
    const item = document.createElement('li');

    item.className = 'todo-item';
    if (todo.completed) {
      item.classList.add('completed');
    }

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = Boolean(todo.completed);
    check.setAttribute('aria-label', todo.text + 'を完了にする');

    check.addEventListener('change', () => {
      const wasCompleted = todo.completed;
      todo.completed = check.checked;

      if (!wasCompleted && todo.completed) {
        congratsText.textContent = 'おめでとう！「' +
          todo.text + '」を達成したね！';
        congratsMessage.hidden = false;
      } else {
        congratsMessage.hidden = true;
      }

      saveAndRender();
    });

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.text;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete-button';
    deleteButton.textContent = '削除';
    deleteButton.setAttribute('aria-label', todo.text + 'を削除');

    deleteButton.addEventListener('click', () => {
      todos = todos.filter(item => item.id !== todo.id);
      congratsMessage.hidden = true;
      saveAndRender();
    });

    item.append(check, text, deleteButton);
    list.append(item);
  }

  emptyMessage.hidden = todos.length > 0;
}




