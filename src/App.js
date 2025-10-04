
import { useState } from 'react';
import './App.css';

function App() {

  const [data, setData] = useState({
    username: "",
    password: "",
  });

  const [success, setSuccess] = useState(null);




  const handleInput = (e) => {
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const validate = () => {
    if (data.username === 'user' && data.password === 'password') {
      return true;
    }
    else {
      return false;
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      setSuccess(true);
    } else {
      setSuccess(false);
    }
  }



  return (
    <div className="App">
      <h1>Login Page</h1>

      {!success ?
        (< div >
          {success === false && (<p>Invalid username or password</p>)}
          <form onSubmit={(e) => handleSubmit(e)}>
            <label htmlFor='username'>Username</label>
            <input onChange={(e) => handleInput(e)} name='username' placeholder='username' type='text' id='username' required /> <br />
            <label htmlFor='password'>Password</label>
            <input onChange={(e) => handleInput(e)} name='password' placeholder='password' type='text' id='password' required /> <br />

            <button type='submit'>Submit</button>
          </form>
        </div>) : (<p>Welcome, user!</p>)
      }

    </div >

  );
}

export default App;
