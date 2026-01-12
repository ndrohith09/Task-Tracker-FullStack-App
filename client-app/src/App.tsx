import { useEffect, useState } from "react";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

const API_URL = "http://127.0.0.1:8000";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    const res = await fetch(`${API_URL}/tasks`);
    const data = await res.json();
    setTasks(data);
  };

    useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;

    setLoading(true);
    await fetch(`${API_URL}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });

    setTitle("");
    setLoading(false);
    fetchTasks();
  };

  const completeTask = async (id: number) => {
    await fetch(`${API_URL}/tasks/${id}/complete`, {
      method: "PUT",
    });
    fetchTasks();
  };

  const deleteTask = async (id: number) => {
  await fetch(`${API_URL}/tasks/${id}`, {
    method: "DELETE",
  });
  fetchTasks();
};



  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-6">
        <h1 className="text-2xl font-bold mb-4">📝 My Tasks</h1>

        {/* Input Field at Top */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Add a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={addTask}
            disabled={loading}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            Add
          </button>
        </div>

        {/* Task List Below */}
        <ul className="space-y-3">
          {tasks.length === 0 && (
            <p className="text-gray-500 text-center">
              No tasks yet. Add one above 👆
            </p>
          )}

          {tasks.map((task) => (
  <li
    key={task.id}
    className="flex justify-between items-center border rounded-lg px-4 py-3"
  >
    <span
      className={`text-sm ${
        task.completed
          ? "line-through text-gray-400"
          : "text-gray-800"
      }`}
    >
      {task.title}
    </span>

    {/* Action Buttons */}
    <div className="flex gap-2">
      {!task.completed && (
        <button
          onClick={() => completeTask(task.id)}
          className="text-xs bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600"
        >
          Complete
        </button>
      )}

      {task.completed && (
        <button
          onClick={() => deleteTask(task.id)}
          className="text-xs bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
        >
          Delete
        </button>
      )}
    </div>
  </li>
))}

        </ul>
      </div>
    </div>
  );
}
