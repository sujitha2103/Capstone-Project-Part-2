import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddSession(props) {
  const navigate = useNavigate();

  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("");
  const [reminder, setReminder] = useState("");

 const handleSubmit = async (e) => {
    e.preventDefault();

    const session = {
      sessionId: Date.now(),
      userId: Number(props.userId),
      subject,
      topic,
      date,
      duration:Number(duration),
      reminder,
      status: "Pending"
    };

    props.onAdd(session);

    navigate("/studentdashboard");
  };

  return (
    <div>
      <h2>Add Study Session</h2>

      <form onSubmit={handleSubmit}>

        <label>Subject:</label>
        <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)}/>
        <br /><br />

        <label>Topic:</label>
        <input type="text" value={topic} onChange={(e) => setTopic(e.target.value)}/>
        <br /><br />

        <label>Date:</label>
        <input
          type="date" value={date} onChange={(e) => setDate(e.target.value)}/>
        <br /><br />

        <label>Duration (Minutes):</label>
        <input type="number" value={duration} onChange={(e) => setDuration(e.target.value)}/>
        <br /><br />

        <label>Reminder:</label>
        <input type="text" value={reminder} onChange={(e) => setReminder(e.target.value)} placeholder="Example: 10:00 AM"/>
        <br /><br />

        <button type="submit">Save Session</button>

      </form>
    </div>
  );
}

export default AddSession;
