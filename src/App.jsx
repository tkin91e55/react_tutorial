import {useState} from 'react';

function App () {

  const [is_turn_x, set_turn_x] = useState(false);
  const [winner,set_winner] = useState(null);
  const [sqr_states, set_states] = useState(Array(9).fill(null));

  // history is just an array of arrays of squares
  const init_hist = Array(9).fill(null);
  init_hist[0] = sqr_states;
  const [hist_states, set_history] = useState(init_hist);
  // cur_move is from 0-8, for history retrival
  const [cur_move, set_cur_move] = useState(0);


  // list of winning patterns
  const winning_patterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];
  function checkWinner(sqrts) {
    for (let comb of winning_patterns) {
      let [a,b,c] = comb
      if (sqrts[a]==sqrts[b] && sqrts[b]==sqrts[c] && sqrts[a]!=null) {
        let _winner = is_turn_x ? 'X' : 'O'
        set_winner(_winner)
        return true
      }
    }
    return false
  }

  function Square({idx}) {

    function handleClick() {

      console.log(sqr_states)
      console.log(`Sqaure ${idx} clicked`)

      if (sqr_states[idx]) return
      if (winner) return

      let new_sqrts = sqr_states.slice()
      new_sqrts[idx] = is_turn_x ? 'X' : 'O'
      set_states(new_sqrts)

      let new_hist_states = hist_states.slice()
      new_hist_states[cur_move+1] = new_sqrts
      //set_history(...hist_states.slice(0,cur_move+1),new_sqrts)
      set_history(new_hist_states)
      set_cur_move(cur_move+1)

      let end_game = checkWinner(new_sqrts)
      if (end_game) return

      set_turn_x(!is_turn_x)
    }

    const btn_id = "btn-"+idx
    return <button id={btn_id}
                   className="border"
                   style={{height:'50px', width:'50px'}}
                   onClick={handleClick}>
          {sqr_states[idx]}
          </button>
  }

  function GameState(){
    if (!winner) {
      const player = is_turn_x ? 'X' : 'O';
      const text = <div>Current Player: <b>{player}</b></div>
      return text
    }
    return <div>Winner: <b>{winner}</b></div>
  }

  function Board() {
    return (
      <>
          <GameState />
          <div className="row"> <Square idx='0'/> <Square idx='1'/> <Square idx='2'/></div>
          <div className="row"> <Square idx='3'/> <Square idx='4'/> <Square idx='5'/></div>
          <div className="row"> <Square idx='6'/> <Square idx='7'/> <Square idx='8'/></div>
      </>
    )
  }

  function History() {

    function JumpTo (key) {
      // let value = parseInt(evt.target.getAttribute('value'))
      let value = parseInt(key)
      console.log(`JumpTo() with ${value}`)
      set_cur_move(value)
      set_states(hist_states[value])
      set_winner(null)
      set_turn_x( value % 2 ? true : false)
    }

    function RenderSteps (){
      return hist_states.map((states,index) => {
        if (states && index<=cur_move) {
          return <li key={index}>
            <button onClick={()=>{JumpTo(index)}}>
              { index==0 ? 'Reset' : `Jump to state ${index}`}
            </button>
            </li>
        }
        return null
      })
    }

    return (
      <>
        <div>History Panel</div>
        <ol>
          <RenderSteps />
        </ol>
      </>
    )
  }

  return (
    <>
      <div className="container">
        <div className="d-flex">
          <div className="col" id="board"> <Board /> </div>
          <div className="col" id="history"><History /></div>
        </div>
      </div>
    </>
  )
}

export default App
