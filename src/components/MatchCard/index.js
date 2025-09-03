// Write your code here
// Write your code here
// import {Link} from 'react-router-dom'

import './index.css'

const MatchCard = props => {
  const {details} = props
  const {
    umpires,
    result,
    manOfTheMatch,
    id,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
    matchStatus,
  } = details

  return (
    <li className="item-container">
      <img src={competingTeamLogo} alt={competingTeam} />
      <p>{venue}</p>
      <p>{date}</p>
      <p>{firstInnings}</p>
      <p>{secondInnings}</p>
      <p>{matchStatus}</p>
      <p>{manOfTheMatch}</p>
      <p>{result}</p>
      <p>{umpires}</p>
    </li>
  )
}

export default MatchCard
