// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'

// import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import './index.css'

import LatestMatch from '../LatestMatch'

import MathCard from '../MatchCard'

class TeamCard extends Component {
  state = {
    recentMatches: [],
    latestMatchDetails: '',
    teamBannerUrl: '',
    isLoading: true,
  }

  componentDidMount() {
    this.getBlogItemData()
  }

  getBlogItemData = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    // const {latest_match_details} = data
    const {latest_match_details, team_banner_url} = data
    const latestMatchDetails = {
      umpires: latest_match_details.umpires,
      result: latest_match_details.result,
      manOfTheMatch: latest_match_details.man_of_the_match,
      id: latest_match_details.id,
      date: latest_match_details.date,
      venue: latest_match_details.venue,
      competingTeam: latest_match_details.competing_team,
      competingTeamLogo: latest_match_details.competing_team_logo,
      firstInnings: latest_match_details.first_innings,
      secondInnings: latest_match_details.second_innings,
      matchStatus: latest_match_details.match_status,
    }
    const {recent_matches} = data
    const recentMatches = recent_matches.map(x => ({
      umpires: x.umpires,
      result: x.result,
      manOfTheMatch: x.man_of_the_match,
      id: x.id,
      date: x.date,
      venue: x.venue,
      competingTeam: x.competing_team,
      competingTeamLogo: x.competing_team_logo,
      firstInnings: x.first_innings,
      secondInnings: x.second_innings,
      matchStatus: x.match_status,
    }))

    this.setState({
      isLoading: false,
      recentMatches,
      latestMatchDetails,
      teamBannerUrl: team_banner_url,
    })
  }

  renderTeamCard = () => {
    const {teamBannerUrl, latestMatchDetails, recentMatches} = this.state
    return (
      <div>
        <img src={teamBannerUrl} alt="team banner" />
        <LatestMatch details={latestMatchDetails} />
        <ul>
          {recentMatches.map(x => (
            <MathCard key={x.id} details={x} />
          ))}
        </ul>
      </div>
    )
  }

  render() {
    const {isLoading} = this.state

    return (
      <div className="blog-container">
        {isLoading ? (
          <div data-testid="loader">
            <Loader
              data-testid="loader"
              type="TailSpin"
              color="#00BFFF"
              height={50}
              width={50}
            />
          </div>
        ) : (
          this.renderTeamCard()
        )}
      </div>
    )
  }
}

export default TeamCard
