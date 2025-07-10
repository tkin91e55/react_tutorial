
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function myApp() {
  const [count, setCount] = useState(0)
  let myvar = 'sadf'

  function MyButton () {
    let [cnt,setCnt] = useState(100)

    function handleClick() {
      setCnt(cnt + 1)
    }
    return (
        <button onClick={handleClick}>Click me {cnt}</button>
    )
  }

  function Mybuttons () {
    let aalist = [
      {title: 'caddage', id:1},
      {title: 'caddage2', id:2},
      {title: 'caddage3', id:3}
      ];
    return (
      <ul className="list-inline">
      {aalist.map(x =>
          <li key={x.id} id={x.id}>
            <button onClick={handleClick} className="list-inline-item mt-1" key={x.id}>
              {x.title}
            </button>
          </li>
        )}
      </ul>
    )
  }

  function ParamButton({ title, id }) {
    let tl = 'btn-' + title
    return (
      <button id={id} title={tl}>{title}</button>
    )
  }

  function handleClick(anything) {
    console.log('anything', anything)
    console.log('Button clicked, log')
  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount(count - 1)}>
          count is {count}
        </button>

        <Mybuttons />
        <MyButton />
        <MyButton />
        <ParamButton title="test" id="test1" />
        <ParamButton title="test test" id="test2" />

        <button onClick={handleClick}> show log/alert</button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

// https://javascript.info/first-steps
// https://javascript.info/import-export
export default myApp
