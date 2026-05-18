/*import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
*/
import './App.css';
function App(){
  function showMessage(){
    alert("User Registered successfully");
  }
  return(
    <div className="App">
      <header className="App-header"><h1>Sign In</h1>
        <br></br>
        
        
        <div>
          
      <form className='App-form'>
         <label>Name:</label>
        <input type="text" placeholder="Enter registered  username">
        
        </input>
        <br></br>
        <br></br>
        <label>Password:</label>
        <input type="password" placeholder="Enter 6 digit password"></input>
        <br></br>
        <br></br>
        <button onClick={showMessage()}>Signin</button>
      </form>
      </div>
      </header>
    </div>
  );
}
export default App;