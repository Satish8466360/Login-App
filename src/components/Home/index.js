// Write your code here
import {Component} from 'react'

import Message from '../Message'

import Login from '../Login'

import Logout from '../Logout'



import './index.css'

class Home extends Component {
  state = {
    isLoggedin: false,
  }

  onClickButton = () => {
    this.setState(prevState => {
      return {
        isLoggedin: !prevState.isLoggedin,
      }
    })
  }

  render() {
    const {isLoggedin} = this.state
    return (
      <div className="app-container">
        <div className="app-card">
          <Message isLoggedin={isLoggedin} />
          {isLoggedin ? (
            <Logout clickButton={this.onClickButton} />
          ) : (
            <Login clickButton={this.onClickButton} />
          )}
        </div>
      </div>
    )
  }
}
export default Home
