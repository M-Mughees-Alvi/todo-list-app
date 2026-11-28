import "./QuickAccess.css";
function QuickAccess({ setFilter, setTodoList, todosCount }) {
  const handleClearStorage = () => {
    if (todosCount === 0) {
      window.alert("The Data has already been cleared");
    } else {
      const isConfirmed = window.confirm(
        "Are you sure you want to clear all saved data?",
      );

      if (isConfirmed) {
        localStorage.removeItem("userTodos");
        window.alert("All data cleared.");
        setTodoList([]);
      }
    }
  };
  return (
    <div className="quick-access-card">
      <h3>Quick Access</h3>
      <div className="quick-access-buttons">
        <button onClick={() => setFilter("all")}>All Todos</button>
        <button onClick={() => setFilter("active")}>Active Todos</button>
        <button onClick={() => setFilter("completed")}>Completed Todos</button>
        <button onClick={() => setFilter("pending")}>Pending Todos</button>
        <button onClick={() => setFilter("deleted")}>Deleted Todos</button>
        <button onClick={handleClearStorage} style={{ backgroundColor: "red" }}>
          Remove All Permanently
        </button>
      </div>
    </div>
  );
}
export default QuickAccess;
