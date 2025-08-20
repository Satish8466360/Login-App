// Write your code here
import './index.css'

const Login = props => {
  const {clickButton} = props
  return (
    <button type="button" className="button" onClick={clickButton}>
      Login
    </button>
  )
}
export default Login
