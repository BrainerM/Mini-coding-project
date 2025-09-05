document.addEventListener('DOMContentLoaded', () => {
    // Dapatkan referensi ke elemen HTML
    const form = document.getElementById('todo-form');
    const taskInput = document.getElementById('task-input');
    const dueDateInput = document.getElementById('due-date-input');
    const taskList = document.getElementById('task-list');
    const deleteAllBtn = document.getElementById('delete-all-btn');
    const noTaskMessage = document.getElementById('no-task-message');

    // Muat tugas dari penyimpanan lokal atau mulai dengan array kosong
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    // Fungsi untuk menyimpan tugas ke penyimpanan lokal
    const saveTasks = () => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    // Fungsi untuk menampilkan tugas di tabel
    const renderTasks = (filteredTasks = tasks) => {
        // Kosongkan tabel dari semua konten sebelumnya
        taskList.innerHTML = '';

        // Tampilkan pesan "No task found" jika daftar kosong
        if (filteredTasks.length === 0) {
            noTaskMessage.style.display = 'table-row';
            taskList.appendChild(noTaskMessage);
        } else {
            noTaskMessage.style.display = 'none';
            filteredTasks.forEach((task, index) => {
                const row = document.createElement('tr');
                row.className = `border-t border-gray-600 ${task.completed ? 'text-gray-500 line-through' : ''}`;
                row.innerHTML = `
                    <td class="p-4">${task.text}</td>
                    <td class="p-4">${task.dueDate || 'N/A'}</td>
                    <td class="p-4">
                        <button class="toggle-status-btn bg-gray-500 hover:bg-gray-600 text-white font-bold py-1 px-2 rounded-md" data-index="${index}">
                            ${task.completed ? 'Selesai' : 'Belum Selesai'}
                        </button>
                    </td>
                    <td class="p-4 text-right">
                        <button class="delete-btn bg-blue-400 hover:bg-blue-500 text-gray-900 font-bold py-1 px-2 rounded-md" data-index="${index}">
                            Hapus
                        </button>
                    </td>
                `;
                taskList.appendChild(row);
            });
        }
    };

    // Menangani pengiriman formulir untuk menambahkan tugas baru
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = taskInput.value.trim();
        const dueDate = dueDateInput.value;

        if (text) {
            const newTask = {
                text,
                dueDate,
                completed: false
            };
            tasks.push(newTask);
            saveTasks();
            renderTasks();
            form.reset();
        }
    });

    // Menangani klik pada tombol di dalam tabel
    taskList.addEventListener('click', (e) => {
        const target = e.target;
        if (target.classList.contains('delete-btn')) {
            const index = target.dataset.index;
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        } else if (target.classList.contains('toggle-status-btn')) {
            const index = target.dataset.index;
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        }
    });

    // Menangani tombol "Hapus Semua"
    deleteAllBtn.addEventListener('click', () => {
        tasks = [];
        saveTasks();
        renderTasks();
    });

    // Menangani tombol "Filter"
    document.getElementById('filter-btn').addEventListener('click', () => {
        const incompleteTasks = tasks.filter(task => !task.completed);
        renderTasks(incompleteTasks);
    });

    // Panggil fungsi renderTasks saat halaman pertama kali dimuat
    renderTasks();
});