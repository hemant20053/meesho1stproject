import React from 'react'

function login() {
  return (
    <div>
      <div className="login">
        <form>
          <h1>Login</h1> <br />
          <input type="text" placeholder='Username' />
          <input type="password" placeholder='Password' /> <br />
          <div className="logbtn">
            <button type='submit'>Login</button>
          </div>
          <p>Don't have an account?  <span>Sign Up</span></p>
        </form>
      </div>
    </div>
  )
}

export default login
