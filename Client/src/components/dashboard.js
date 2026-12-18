import { useNavigate } from "react-router-dom";

function StudentDashboard(props) {
  const sessions = props.sessions || [];
  const completed = sessions.filter(
    (session) => session.status === "Completed"
  ).length;
  const pending = sessions.length - completed;

  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <h1>Smart Study Planner</h1>
      <h2>Student Dashboard</h2>
      <h3>Progress Summary</h3>

      <p>Total Sessions: {sessions.length}</p>
      <p>Completed Sessions: {completed}</p>
      <p>Pending Sessions: {pending}</p>

      <h3>Today's Study Sessions</h3>

      {sessions.length === 0 ? (
        <p>No study sessions added yet.</p>
      ) : (
        sessions.map((session, index) => (
          <div key={index}>
            <h4>{session.subject}</h4>
            <p>Topic: {session.topic}</p>
            <p>Date: {session.date}</p>
            <p>Duration: {session.duration} minutes</p>
            <p>Reminder: {session.reminder}</p>
            <p>Status: {session.status}</p>

            {session.status === "Pending" && (
              <button onClick={() => props.onComplete(index)}>
                Mark as Completed
              </button>
            )}

            <button onClick={() => props.onDelete(index)}>
              Delete
            </button>
            <button onClick={() => { props.onEdit(index); navigate("/editsession");}}>
            Edit
            </button>
          </div>
        ))
      )}

      <button onClick={props.onAdd}>
        Add Study Session
      </button>

    </div>
  );
}

export default StudentDashboard;
