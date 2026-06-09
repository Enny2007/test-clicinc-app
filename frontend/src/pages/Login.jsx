import React, { Component } from "react";
import hospitalBg2 from "../assets/images/hospitalBg2.jpg";

export class Login extends Component {
  constructor(props) {
    super(props);

    this.state = {
      matricNo: "",
      email: "",
      password: "",
      activeRole:"student",
    };
  }

  handleMatricNoChange = (event) => {
    this.setState({
      matricNo: event.target.value,
    });
  };
   handleEmailChange = (event) => {
  this.setState({
    email: event.target.value,
  });
 };


  handlePasswordChange = (event) => {
    this.setState({
      password: event.target.value,
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    alert(`${this.state.activeRole === "student" ? this.state.matricNo : this.state.email} ${this.state.password}`);
  };

  render() {
    return (
      <div
        className="min-h-screen bg-cover bg-center relative flex items-center justify-center px-6 py-10"
        style={{
          backgroundImage: `url(${hospitalBg2})`,
        }}
      >
        {/* dark overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* main content */}
        <div className="relative z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          
          {/* Lleft content */}
          <div className="text-white flex flex-col justify-center">
            <p className="uppercase tracking-[6px] text-sm text-blue-300 mb-4">
              University Clinic
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Smart <br />
              Healthcare <br />
              Management
            </h1>

            <p className="text-gray-200 text-lg max-w-lg leading-8">
              Fast, secure and efficient healthcare access for
              students, doctors, pharmacists and clinical staff.
            </p>
          </div>

          {/* right content */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md backdrop-blur-xl bg-white/10 border border-white/20 rounded-[35px] p-8 shadow-2xl">
              
              {/* heading */}
              <div className="mb-8">
               
                {/* USER TYPE TOGGLE */}

       <div className="mb-8">
  
       {/* TOGGLE CONTAINER */}
      <div className="bg-white/10 border border-white/20 px-1 rounded-3xl flex items-center gap-2 backdrop-blur-md w-content">
    
       {/* STUDENT BUTTON */}
            <button
            type="button"
            onClick={() => this.setState({ activeRole: "student" })}
            className={`flex-1 py-1 rounded-xl font-medium transition-all duration-300
            ${
                this.state.activeRole === "student"
                ? "bg-white text-black shadow-lg"
                : "bg-transparent text-gray-300 hover:bg-white/10"
            }`}
            >
            Student
            </button>

            {/* STAFF BUTTON */}
            <button
            type="button"
            onClick={() => this.setState({ activeRole: "staff" })}
            className={`flex-1 py-1 rounded-xl font-medium transition-all duration-300
            ${
                this.state.activeRole === "staff"
                ? "bg-white text-black shadow-lg"
                : "bg-transparent text-gray-300 hover:bg-white/10"
            }`}
            >
            Staff
            </button>
        </div>
          </div>



                <h2 className="text-3xl font-bold text-white mb-2">

                  Welcome Back
                </h2>

                <p className="text-gray-200">
                  Login to continue
                </p>
              </div>

              {/* form */}
              <form
                onSubmit={this.handleSubmit}
                className="flex flex-col gap-5"
              >
                {/* matric no */}
                <div className="flex flex-col gap-2">
                  <label className="text-white text-sm ">
                    {this.state.activeRole === "student" ? "Matric Number" : "Email"}
                   
                  </label>

                  <input
                    type={this.state.activeRole=== "student" ? "text" : "email" }
                    value={this .state.activeRole === "student" ? this.state.matricNo : this.state.email}
                    onChange={this.state.activeRole === "student" ? this.handleMatricNoChange : this.handleEmailChange}
                    placeholder={this.state.activeRole === "student" ? "Enter your matric number" : "Enter your email"}
                    className="bg-white/20 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-gray-300 outline-none focus:border-blue-400"
                  />
                </div>

                {/* password */}
                <div className="flex flex-col gap-2">
                  <label className="text-white text-sm">
                    Password
                  </label>

                  <input
                    type="password"
                    value={this.state.password}
                    onChange={this.handlePasswordChange}
                    placeholder="Enter your password"
                    className="bg-white/20 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-gray-300 outline-none focus:border-blue-400"
                  />
                </div>

                
                <div className={`flex flex-col gap-2 ${this.state.activeRole === "staff" ? "" : "hidden"}`}>
                  <label className="text-white text-sm">
                    Role
                  </label>

                  <select
                    className="bg-white/20 border border-white/20 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-400"
                  >
                    <option className="text-black">
                      Select role
                    </option>
                  
                 
                    <option className="text-black">
                      Admin
                    </option>

                    <option className="text-black">
                     Cashier
                    </option>

                    <option className="text-black">
                      Doctor
                    </option>

                     <option className="text-black">
                      Nurse
                    </option>

                     <option className="text-black">
                      Pharmacist
                    </option>

                  </select>
                </div> 

                {/* forgot password */}
                <div className="text-left">
                  <a
                    href="#"
                    className="text-sm text-blue-200 hover:text-white"
                  >
                    Forgot Password?
                  </a>
                </div>

                {/* button */}
                <button
                  type="submit"
                  className="bg-white/15 hover:bg-gray-600 transition-all duration-300 text-white font-semibold py-3 rounded-xl mt-2"
                >
                    
                  Sign In
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Login;