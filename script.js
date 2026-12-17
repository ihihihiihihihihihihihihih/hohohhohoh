// ToDoの追加・完了・削除と、きげん・天気の保存

const STORAGE_KEY = 'class-todo-items-v1';
const DAILY_KEY = 'deep-sea-todo-daily-v1';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const emptyMessage = document.getElementById('empty-message');

const congratsMessage = document.getElementById('congrats-message');
const congratsText = document.getElementById('congrats-text');

const moodSelect = document.getElementById('mood-select');
const weatherInput = document.getElementById('weather-input');

let todos = loadTodos();

loadDailyInfo();
render();

// タスクを追加する
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = input.value.trim();

  if (!text) return;

  todos.push({
    id: (crypto.randomUUID
      ? crypto.randomUUID()
      : String(Date.now()) + Math.random()),
    text: text,
    completed: false
  });

  input.value = '';
  congratsMessage.hidden = true;

  saveAndRender();
  input.focus();
});

// タスクを読み込む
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

// きげんと天気を読み込む
function loadDailyInfo() {
  try {
    const info = JSON.parse(
      localStorage.getItem(DAILY_KEY) || '{}'
    );

    moodSelect.value = info.mood || '';
    weatherInput.value = info.weather || '';

  } catch {
    moodSelect.value = '';
    weatherInput.value = '';
  }
}

// きげんと天気を保存する
function saveDailyInfo() {
  localStorage.setItem(
    DAILY_KEY,
    JSON.stringify({
      mood: moodSelect.value,
      weather: weatherInput.value
    })
  );
}

moodSelect.addEventListener('change', saveDailyInfo);
weatherInput.addEventListener('input', saveDailyInfo);

// 保存して画面を更新する
function saveAndRender() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(todos)
  );

  render();
}

// タスク一覧を表示する
function render() {
  list.replaceChildren();

  for (const todo of todos) {

    const item = document.createElement('li');

    item.className =
      'todo-item' + (todo.completed ? ' completed' : '');

    // チェックボックス
    const check = document.createElement('input');

    check.type = 'checkbox';
    check.checked = Boolean(todo.completed);

    check.setAttribute(
      'aria-label',
      todo.text + 'を完了にする'
    );

    check.addEventListener('change', () => {

      const wasCompleted = Boolean(todo.completed);

      todo.completed = check.checked;

      // タスクを完了したとき
      if (!wasCompleted && todo.completed) {

        congratsText.textContent =
          '「' + todo.text + '」を達成したね！';

        congratsMessage.hidden = false;

      } else if (!todo.completed) {

        congratsMessage.hidden = true;

      }

      saveAndRender();
    });

    // タスクの文字
    const text = document.createElement('span');

    text.className = 'todo-text';
    text.textContent = todo.text;

    // 削除ボタン
    const deleteButton = document.createElement('button');

    deleteButton.type = 'button';
    deleteButton.className = 'delete-button';
    deleteButton.textContent = '削除';

    deleteButton.setAttribute(
      'aria-label',
      todo.text + 'を削除'
    );

    deleteButton.addEventListener('click', () => {

      todos = todos.filter(
        item => item.id !== todo.id
      );

      saveAndRender();
    });

    item.append(check, text, deleteButton);
    list.append(item);
  }

  emptyMessage.hidden = todos.length > 0;
}


