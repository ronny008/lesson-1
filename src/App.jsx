import phoneimage from "./assets/image.png";
import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="left">
        <h2>
          Social media shared today, tomorrow
          <br />
          or by location
        </h2>

        <img
          src={phoneimage}
          alt="phones"
          className="phone-img"
        />
      </div>

      <div className="right">
        <div className="form-box">
          <h1>Create account</h1>
          <p>For business, band or celebrity</p>
          <div className="row">
            <input type="name" placeholder="first name" />
             <input type="name" placeholder=" last name" />

          </div>

          <div className="row">
            <input type="email" placeholder="Email" />
            <input type="date"  />
          </div>

          <div className="row">
            <input
              type="password"
              placeholder="Password"
            />
            <input
              type="password"
              placeholder="Confirm Password"
            />
          </div>
         <div className="create_button">
          <button className="create-btn">
            Create Account
          </button>
          
          <button className="Google">
           <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google"/>
            <div className="gsign"> Sign in with google</div>
          </button>
          </div>
          <div className="login">
            <span>Don't have an account?</span>
            <a href="/">login🤞</a>
            


          </div>
        </div>
      </div>
    </div>
  );
}


export default App;