// Write your code here
import './index.css'
const Logout = props => {
  const {clickButton} = props
  return (
    <button type="button" className="logout-button" onClick={clickButton}>
      Logout
    </button>
  )
}
export default Logout
