import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link component
import axios from 'axios'
const Signup = () => {
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Handle input changes for each field
  const handleNameChange = (e) => setName(e.target.value);
  const handleEmailChange = (e) => setEmail(e.target.value);
  const handlePasswordChange = (e) => setPassword(e.target.value);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page refresh
    axios.post('https://localhost:3001/register',{name,email,password})
    .then(result => console.log(result))
    .catch(err=> console.log(err))
    
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card mt-5">
            <div className="card-header bg-primary text-white text-center">
              <h4>Sign Up</h4>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                {/* Full Name Input */}
                <div className="mb-3">
                  <label htmlFor="name">
                    <strong>Name</strong>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Name"
                    autoComplete="off"
                    name="name"
                    className="form-control rounded-0"
                    value={name}
                    onChange={handleNameChange} // Handling name change
                    required
                  />
                </div>

                {/* Email Input */}
                <div className="mb-3">
                  <label htmlFor="email">
                    <strong>Email</strong>
                  </label>
                  <input
                    type="email"
                    placeholder="Enter Email"
                    autoComplete="off"
                    name="email"
                    className="form-control rounded-0"
                    value={email}
                    onChange={handleEmailChange} // Handling email change
                    required
                  />
                </div>

                {/* Password Input */}
                <div className="mb-3">
                  <label htmlFor="password">
                    <strong>Password</strong>
                  </label>
                  <input
                    type="password"
                    placeholder="Enter Password"
                    name="password"
                    className="form-control rounded-0"
                    value={password}
                    onChange={handlePasswordChange} // Handling password change
                    required
                  />
                </div>

                {/* Submit Button */}
                <button type="submit" className="btn btn-primary btn-block">
                  Register
                </button>
              </form>
            </div>

            <div className="card-footer text-center">
              <p className="mt-3">
                Already have an account?{' '}
                <Link to="/login" className="btn btn-link">Log in</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
