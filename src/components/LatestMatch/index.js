// Write your code here
import {Link} from 'react-router-dom'

import './index.css'

const LatestMatch = props => {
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
    <div className="item-container">
      <img src={competingTeamLogo} alt={`latest match ${competingTeam}`} />
      <img src={competingTeamLogo} alt={`competing team ${competingTeam}`} />
      <p>{venue}</p>
      <p>{date}</p>
      <p>{competingTeam}</p>
      <p>{firstInnings}</p>
      <p>{secondInnings}</p>
      <p>{matchStatus}</p>
      <p>{manOfTheMatch}</p>
      <p>{result}</p>
      <p>{umpires}</p>
    </div>
  )
}

export default LatestMatch
