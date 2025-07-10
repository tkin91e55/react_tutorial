import {useState} from 'react';

function App () {

  const [is_turn_x, set_turn_x] = useState(false);
  const [winner,set_winner] = useState(null);
  const [sqr_states, set_states] = useState(Array(9).fill(null));
  const [hist_states, set_history] = useState(Array(9).fill(null));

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

  function Square(idx) {
    const {idx:num} = idx //destructuring

    function handleClick(evt) {
      evt.preventDefault()

      console.log(sqr_states)
      console.log(`Sqaure ${num} clicked`)

      if (sqr_states[num]) return
      if (winner) return

      let new_sqrts = sqr_states.slice()
      new_sqrts[num] = is_turn_x ? 'X' : 'O'
      set_states(new_sqrts)
      let end_game = checkWinner(new_sqrts)

      if (end_game) return
      set_turn_x(!is_turn_x)
    }

    const btn_id = "btn-"+num
    return <button id={btn_id}
                   className="border"
                   style={{height:'50px', width:'50px'}}
                   onClick={handleClick}>
          {sqr_states[num]}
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
      <div className="container">
        <div className="d-flex">
          <div className="col" id="main">
            <GameState />
            <div className="row"> <Square idx='0'/> <Square idx='1'/> <Square idx='2'/></div>
            <div className="row"> <Square idx='3'/> <Square idx='4'/> <Square idx='5'/></div>
            <div className="row"> <Square idx='6'/> <Square idx='7'/> <Square idx='8'/></div>
          </div>
          <div className="col" id="history">History Panel</div>
        </div>
      </div>
      </>
    )
  }

  return (
    <>
      <Board />
    </>
  )
}

export default App
