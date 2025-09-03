// Write your code here
import {Component} from 'react'

import Loader from 'react-loader-spinner'

// import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import TeamCard from '../TeamCard'

import './index.css'

class Home extends Component {
  state = {isLoading: true, teamData: []}

  componentDidMount() {
    this.getteamData()
  }

  getteamData = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    // const statusCode = await response.statusCode
    // console.log(statusCode)
    const data = await response.json()
    const {teams} = data
    const formattedData = teams.map(eachItem => ({
      id: eachItem.id,
      name: eachItem.name,
      teamImageUrl: eachItem.team_image_url,
    }))
    this.setState({teamData: formattedData, isLoading: false})
  }

  render() {
    const {teamData, isLoading} = this.state
    console.log(isLoading)

    return (
      <>
        <img
          src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
          alt="ipl logo"
        />
        <h1>IPL Dashboard</h1>
        <div className="blog-list-container">
          {isLoading ? (
            <div data-testid="loader">
              <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
            </div>
          ) : (
            teamData.map(item => <TeamCard blogData={item} key={item.id} />)
          )}
        </div>
      </>
    )
  }
}

export default Home
