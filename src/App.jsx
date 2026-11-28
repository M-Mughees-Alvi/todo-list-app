import { useEffect, useState } from "react";
import "./App.css";
import hero from "./assets/hero.png";
import Header from "./components/header/header";
import Footer from "./components/footer/footer";
import AddTask from "./components/Main/AddTask/AddTask";
import List from "./components/Main/List/List";
import ProgressRing from "./components/Main/Progress/ProgressRing";
import QuickAccess from "./components/Main/Quick Access/QuickAccess";
function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("userTodos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const setVisibleTodos = () => {
    switch (filter) {
      case "all":
        return todos;
      case "active":
        return activeTodos;
      case "completed":
        return activeTodos.filter((todo) => todo.isCompleted);
      case "pending":
        return activeTodos.filter((todo) => !todo.isCompleted);
      case "deleted":
        return deletedTodos;
      default:
        return activeTodos;
    }
  };
  const [filter, setFilter] = useState("active");

  const activeTodos = todos.filter((todo) => !todo.deleteInfo.isDeleted);
  const deletedTodos = todos.filter((todo) => todo.deleteInfo.isDeleted);

  const visibleTodos = setVisibleTodos();

  const handleAddTask = (text) => {
    if (!text.trim()) return;
    const now = new Date();
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      isCompleted: false,
      date: `${now.toLocaleDateString()} `,
      currTime: `${now.toLocaleTimeString()}`,
      deleteInfo: {
        isDeleted: false,
        deletedAt: null,
      },
    };
    setTodos((prev) => [newTodo, ...prev]);
  };
  const handleDeleteTask = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              deleteInfo: {
                isDeleted: true,
                deletedAt: Date.now(),
              },
            }
          : todo,
      ),
    );
  };

  useEffect(() => {
    localStorage.setItem("userTodos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="app-container">
      <Header />
      <img className="hero-image" src={hero} alt="Plan.. Focus.. Achieve" />
      <main className="main-content">
        <AddTask onAddTask={handleAddTask} />
        <div className="dashboard">
          <ProgressRing todos={activeTodos} />
          <List
            todoList={visibleTodos}
            setTodoList={setTodos}
            onDelete={handleDeleteTask}
            filter={filter}
          />
          <QuickAccess
            setFilter={setFilter}
            setTodoList={setTodos}
            todosCount={todos.length}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
