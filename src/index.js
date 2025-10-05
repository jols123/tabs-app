import React from 'react';
import ReactDOM from 'react-dom/client';
import Tabs from './components/Tabs';
//import Modal from './components/Modal'; 
import "./index.css";
function App(){
  return(
    <h1>Welcome</h1>
  )
}


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    <Tabs></Tabs>
    {/* <Modal></Modal> */}
  </React.StrictMode>
);


