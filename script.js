const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');

    const tasks = ['ทบทวนพื้นฐาน HTML & CSS', 'ฝึกเขียน JavaScript'];

    function renderTasks() {
      todoList.innerHTML = '';

      if (tasks.length === 0) {
        const emptyItem = document.createElement('li');
        emptyItem.className = 'empty-message';
        emptyItem.textContent = 'ยังไม่มีรายการงานที่ต้องทำ';
        todoList.appendChild(emptyItem);
        return;
      }

      tasks.forEach((task, index) => {
        const li = document.createElement('li');

        const textSpan = document.createElement('span');
        textSpan.className = 'task-text';
        textSpan.textContent = task;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'ลบ';
        deleteBtn.addEventListener('click', () => {
          deleteTask(index);
        });

        li.appendChild(textSpan);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
      });
    }

    function addTask(event) {
      event.preventDefault();
      const newTask = todoInput.value.trim();

      if (newTask !== '') {
        tasks.push(newTask);
        todoInput.value = '';
        todoInput.focus();
        renderTasks();
      }
    }

    function deleteTask(index) {
      tasks.splice(index, 1);
      renderTasks();
    }

    todoForm.addEventListener('submit', addTask);

    renderTasks();