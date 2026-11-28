import "./ProgressRing.css";

function ProgressRing({ todos = [] }) {
  const size = 150;
  const width = 30;
  const trackColor = "rgb(252, 204, 120)";
  const indicatorColor = "#21c400";

  const totalTodos = todos.filter((todo) => !todo.deleteInfo.isDeleted).length;

  const completedTodos =
    totalTodos === 0
      ? 0
      : todos.reduce(
          (completedCount, todo) =>
            todo.isCompleted && !todo.deleteInfo.isDeleted
              ? completedCount + 1
              : completedCount,
          0,
        );

  const todosPercentage =
    totalTodos === 0 ? 0 : (completedTodos / totalTodos) * 100;

  const center = size / 2;
  const radius = center - width / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (todosPercentage / 100) * circumference;

  return (
    <div className="progress-card">
      <strong>Your Progress</strong>
      <div
        className="progress-ring-container"
        style={{ width: size, height: size }}
      >
        <svg className="progress-ring-svg" width={size} height={size}>
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="transparent"
            stroke={trackColor}
            strokeWidth={width}
          />
          <circle
            className="progress-ring-indicator"
            cx={center}
            cy={center}
            r={radius}
            fill="transparent"
            stroke={indicatorColor}
            strokeWidth={width}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <div
          className="progress-ring-label"
          style={{ fontSize: `${size * 0.2}px` }}
        >
          {Math.round(todosPercentage)}%
        </div>
      </div>
      <p>
        You have done {completedTodos} / {totalTodos}
      </p>
    </div>
  );
}

export default ProgressRing;
