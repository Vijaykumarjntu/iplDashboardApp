import {Link} from 'react-router-dom'

const TeamCard = props => {
  const {blogData} = props
  const {id, name, teamImageUrl} = blogData
  return (
    <Link to={`/team-matches/${id}`}>
      <li>
        <img src={teamImageUrl} alt={name} />
        <p>{name}</p>
      </li>
    </Link>
  )
}

export default TeamCard
