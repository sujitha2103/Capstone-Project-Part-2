
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';

import {
  getSessions,
  addSession as addSessionAPI,
  updateSession as updateSessionAPI,
  deleteSession as deleteSessionAPI,
  completeSession as completeSessionAPI
} from './service/apiService';

import Register from './components/register';
import Login from './components/login';
import StudentDashboard from './components/dashboard';
import AddSession from './components/addsession';
import EditSession from './components/editsession';
import './App.css';

function App() {

  const [sessions, setSessions] = useState([]);
  const [userId, setUserId] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Get all sessions
  useEffect(() => {
    getSessions()
      .then(response => {
        setSessions(response.data);
      })
      .catch(error => console.log(error));
  }, []);

  // Add Session
  const addSession = async (session) => {
    try {
      const response = await addSessionAPI(session);
      setSessions([...sessions, response.data.session]);
      alert("Session added successfully");
    } catch (error) {
      console.log(error);
    }
  };

  // Edit Session
  const editSession = (index) => {
    setEditIndex(index);
  };

  // Update Session
  const updateSession = async (updatedSession) => {
    try {
      const response = await updateSessionAPI(
        updatedSession._id,
        updatedSession
      );

      const updated = [...sessions];
      updated[editIndex] = response.data.data;
      setSessions(updated);
      alert("Session updated successfully");
    } catch (error) {
      console.log(error);
    }
  };

  // Complete Session
  const completeSession = async (index) => {
    try {
      const session = sessions[index];
      const response = await completeSessionAPI(session._id);

      const updated = [...sessions];
      updated[index] = response.data.session;
      setSessions(updated);
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Session
  const deleteSession = async (index) => {
    try {
      const session = sessions[index];
      await deleteSessionAPI(session.sessionId);

      setSessions(sessions.filter((s, i) => i !== index));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Register />} />

        <Route
          path="/login"
          element={<Login setUserId={setUserId} />}
        />

        <Route
          path="/studentdashboard"
          element={
            <StudentDashboard
              sessions={sessions}
              onComplete={completeSession}
              onAdd={() => window.location.href = "/addsession"}
              onEdit={editSession}
              onDelete={deleteSession}
            />
          }
        />

        <Route
          path="/addsession"
          element={
            <AddSession
              onAdd={addSession}
              userId={userId}
            />
          }
        />

        <Route
          path="/editsession"
          element={
            <EditSession
              session={sessions[editIndex]}
              onUpdate={updateSession}
            />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
