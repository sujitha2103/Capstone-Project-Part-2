import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addUser } from '../service/apiService';

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate=useNavigate();
  
  const handleRegister = async (e) => {
  e.preventDefault();

  const user = {
    userId: Date.now(),
    name: name,
    email: email,
    password: password
  };

  try {
    await addUser(user);

    alert("Registration successful!");
    navigate('./login');

  } catch (error) {
    console.log(error);
    alert("Registration failed!");
  }
};
  return (
    <div>
      <h1>Student Registration</h1>
      <form onSubmit={handleRegister}>
        <label>Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)}/>
        <br /><br />

        <label>Email</label>
        <input
          type="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
        <br /><br />

        <label>Password</label><br />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
        <br /><br />

        <button type="submit">Register</button>

      </form>
    </div>
  );
}

export default Register;
