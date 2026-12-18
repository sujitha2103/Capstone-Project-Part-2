
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function EditSession(props) {
  const navigate = useNavigate();

  const session = props.session;

  const [subject, setSubject] = useState(session.subject);
  const [topic, setTopic] = useState(session.topic);
  const [date, setDate] = useState(session.date);
  const [duration, setDuration] = useState(session.duration);
  const [reminder, setReminder] = useState(session.reminder);

  const handleSubmit =async (e) => {
    e.preventDefault();

    const updatedSession = {
      ...session,
      subject,
      topic,
      date,
      duration:Number(duration),
      reminder
    };

    props.onUpdate(updatedSession);

    navigate("/studentdashboard");
  };

  return (
    <div>
      <h2>Edit Study Session</h2>

      <form onSubmit={handleSubmit}>

        <label>Subject:</label>
        <input type="text" value={subject}
          onChange={(e) => setSubject(e.target.value)} />
        <br /><br />

        <label>Topic:</label>
        <input type="text" value={topic}
          onChange={(e) => setTopic(e.target.value)} />
        <br /><br />

        <label>Date:</label>
        <input type="date" value={date}
          onChange={(e) => setDate(e.target.value)} />
        <br /><br />

        <label>Duration (Minutes):</label>
        <input type="number" value={duration}
          onChange={(e) => setDuration(e.target.value)} />
        <br /><br />

        <label>Reminder:</label>
        <input type="text" value={reminder}
          onChange={(e) => setReminder(e.target.value)} />
        <br /><br />

        <button type="submit">Update Session</button>

      </form>
    </div>
  );
}

export default EditSession;