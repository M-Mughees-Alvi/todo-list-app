import "./List.css";

function List({ todoList, setTodoList, onDelete, filter }) {
  const actionableTodos = todoList.filter((todo) => !todo.deleteInfo.isDeleted);
  const completeCheck =
    actionableTodos.length > 0 &&
    actionableTodos.every((todo) => todo.isCompleted);

  const handleCompletness = (id) => {
    setTodoList((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo,
      ),
    );
  };

  const handleAllCompleted = () => {
    setTodoList((prev) =>
      prev.map((todo) =>
        actionableTodos.includes(todo)
          ? { ...todo, isCompleted: !completeCheck }
          : todo,
      ),
    );
  };

  const handleDeleteAll = () => {
    setTodoList((prev) =>
      prev.map((todo) =>
        actionableTodos.includes(todo)
          ? {
              ...todo,
              deleteInfo: { isDeleted: true, deletedAt: Date.now() },
            }
          : todo,
      ),
    );
  };

  const handleRestore = (id) => {
    setTodoList((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, deleteInfo: { isDeleted: false, deletedAt: null } }
          : todo,
      ),
    );
  };
  const emptyMessage = {
    active: "Add your first task above and build momentum!",
    all: "Nothing here yet. Add your first task above!",
    pending: "No pending tasks. Nice work!",
    completed: "No completed tasks yet. Keep going!",
    deleted: "Trash is empty.",
  };
  return (
    <div className="list-container">
      <div className="list-header">
        <button
          className="all-completed-btn"
          onClick={handleAllCompleted}
          disabled={actionableTodos.length === 0 || filter === "deleted"}
        >
          All Completed
        </button>
        <p>Your {filter} Todos</p>
        <button
          className="delete-all-btn"
          onClick={handleDeleteAll}
          disabled={actionableTodos.length === 0 || filter === "deleted"}
        >
          Delete All
        </button>
      </div>
      <div className="todo-list">
        {todoList.length === 0 ? (
          <p className="empty-message">{emptyMessage[filter]}</p>
        ) : (
          todoList.map((todo) =>
            todo.deleteInfo.isDeleted === false ? (
              <div
                key={todo.id}
                className="task"
                style={{
                  backgroundColor: todo.isCompleted ? "#0fca22" : "#994f00",
                }}
              >
                <label htmlFor={`task-${todo.id}`}>
                  <input
                    type="checkbox"
                    id={`task-${todo.id}`}
                    checked={todo.isCompleted}
                    onChange={() => handleCompletness(todo.id)}
                  />
                </label>
                <p
                  style={{
                    textDecoration: todo.isCompleted ? "line-through" : "none",
                    color: todo.isCompleted ? "#c2ffa9" : "#ffffff",
                  }}
                >
                  {todo.text}
                </p>
                <div className="todo-date-time">
                  <span
                    className="task-date"
                    style={{
                      fontSize: "0.75rem",
                      opacity: 0.8,
                      color: todo.isCompleted ? "#c2ffa9" : "#ffffff",
                    }}
                  >
                    {todo.date}
                  </span>
                  <span
                    className="task-time"
                    style={{
                      fontSize: "0.75rem",
                      opacity: 0.8,
                      color: todo.isCompleted ? "#c2ffa9" : "#ffffff",
                    }}
                  >
                    {todo.currTime}
                  </span>
                </div>
                <button
                  onClick={() => onDelete(todo.id)}
                  style={{
                    backgroundColor: todo.isCompleted ? "#ad0000" : "#784003",
                  }}
                >
                  X
                </button>
              </div>
            ) : (
              <div
                key={todo.id}
                className="task"
                style={{
                  backgroundColor: todo.deleteInfo.isDeleted
                    ? "#c50000"
                    : "#994f00",
                }}
              >
                <label htmlFor={`task-${todo.id}`}>
                  <input
                    type="checkbox"
                    id={`task-${todo.id}`}
                    checked={todo.isCompleted}
                    onChange={() => handleCompletness(todo.id)}
                    disabled={true}
                  />
                </label>
                <p
                  style={{
                    textDecoration: todo.isCompleted ? "line-through" : "none",
                    color: todo.deleteInfo.isDeleted ? "#fb9393" : "#ffffff",
                  }}
                >
                  {todo.text}
                </p>
                <div className="todo-date-time">
                  <span
                    className="task-date"
                    style={{
                      fontSize: "0.75rem",
                      opacity: 0.8,
                      color: todo.deleteInfo.isDeleted ? "#fb9393" : "#ffffff",
                    }}
                  >
                    {todo.date}
                  </span>
                  <span
                    className="task-date"
                    style={{
                      fontSize: "0.75rem",
                      opacity: 0.8,
                      color: todo.deleteInfo.isDeleted ? "#fb9393" : "#ffffff",
                    }}
                  >
                    {todo.currTime}
                  </span>
                </div>
                <button
                  onClick={() => handleRestore(todo.id)}
                  style={{
                    backgroundColor: "#784003",
                    width: "auto",
                    minWidth: "32px",
                    padding: "5px",
                  }}
                >
                  Restore
                </button>
              </div>
            ),
          )
        )}
      </div>
    </div>
  );
}

export default List;
