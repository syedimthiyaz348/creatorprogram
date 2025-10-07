import './index.css';

const Login = () => {
  return (
    <div className="main-container">
     <div className='login-form'>
        <div>
          <h1>Welcome Back</h1>
          <p className='text-3xl'>Welcome back! Please enter your details</p>
        </div>
        <form>
          <div className = "input-container">
            <label htmlFor="email">Email</label>
            <br/>
            <input placeholder='Enter your email' type="email" id="email" name="email" required />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <br/>
            <input placeholder='**********' type="password" id="password" name="password" required />
          </div>
          <button type="submit">Login</button>
        </form>
     </div>
     <div className='image-container'>
        {/* <img src="https://ik.imagekit.io/wlyrmqlo9/my%20images/Right%20Side.svg?updatedAt=1753810917850" alt="Login Illustration" /> */}
     </div>
    </div>
  );
}

export default Login;