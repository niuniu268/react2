import logo from './logo.svg';
import './App.css';
import {useRef, useState} from "react";
import {createContext, useContext} from "react";

const Context = createContext();

function ContextA() {

    return(
        <div>
            this is the context A
            <ContextB/>
        </div>
    )

}

function ContextB() {
    const msg = useContext(Context);

    return (
        <div>
            this is the context B, {msg}
        </div>
    )
}
function Son( props) {
    return (
        <div>
            <div>{props.child}</div>

        </div>
    )
}
function Son2({onGetMsg}) {

    const sonMsg = 'this is son msg'
    return (
        <button onClick={() => onGetMsg(sonMsg)}>send</button>
    )
}

function A({onGetAMsg}) {
    const nameA = 'this is A name'

    return (
        <div>
             this is A component
            <button onClick={() => onGetAMsg(nameA)}>send</button>
        </div>
    )
}

function B({name}) {
    return (
        <div>
            this is B component <br/>
            {name}
        </div>
    )
}

function App() {
    const name = 'this is father app'
    const [nameB, setName] = useState('')
    const getAName = (nameB) => {
      setName(nameB)
    }

    const msg = 'this is a message'
    const [value, setValue] = useState('')
    const inputRef = useRef(null)
    const onChange = ()=>{
    console.log(inputRef.current.value)
  }

  const getMsg = (sonMsg) => {console.log(sonMsg)}
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
      </header>
        <div>
            <div>
                <input type="uncontrolled-bind" ref={inputRef} onChange={onChange}></input>
            </div>
            <div>
                <input type="controlled-bind" value={value} onChange={e=>setValue(e.target.value)}></input>
            </div>
            <div>
                <Son
                    name = {name}
                    age = {20}
                    isTrue={false}
                    list = {['vue', 'react']}
                    obj = {{name: 'React', age: 20}}
                    cb = {()=> console.log("test")}
                    child = {<span> this is still done.</span>}
                />
            </div>
            <div>
                <Son2
                    onGetMsg = { getMsg } />
            </div>
            <div>
                this is APP
                <A onGetAMsg = { getAName } />
                <B name={nameB}/>
            </div>
            <div>
                <Context.Provider value={msg}>
                    this is APP context
                    <ContextA/>
                </Context.Provider>
            </div>
        </div>

    </div>
  );
}

export default App;
