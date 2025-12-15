import React from 'react';
import logo from './logo.svg';
import './App.css';
import SubmitButton from './component/SubmitButton';
import Navbar from './component/Navbar'; 
import Judul from './component/Judul';
import TabelK from './component/TabelK';

function App() {
  return (
    <div className='App'>
    <Navbar /> 
    <div className="content">
        <header className="App-bg">
          <Judul />
           <TabelK />
          <SubmitButton />
        </header>
    </div>
      </div>
  );
}

export default App;
