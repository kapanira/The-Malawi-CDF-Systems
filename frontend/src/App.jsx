import React, { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function App() {
  // ==========================
  // STATES
  // ==========================
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // REGISTER
  const [fullname, setFullname] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");

  // LOGIN
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // FEEDBACK
  const [feedback, setFeedback] = useState("");

  // PROJECTS
  const [projectName, setProjectName] = useState("");
  const [funding, setFunding] = useState("");
  const [duration, setDuration] = useState("");
  const [location, setLocation] = useState("");

  // SEARCH + EDIT
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // PROJECT DATA
  const [projects, setProjects] = useState([
    {
      projectName: "Road Construction",
      funding: 500,
      duration: 6,
      location: "Lilongwe",
    },
    {
      projectName: "School Blocks",
      funding: 300,
      duration: 4,
      location: "Mzuzu",
    },
    {
      projectName: "Water Project",
      funding: 200,
      duration: 3,
      location: "Blantyre",
    },
  ]);

  // ==========================
  // ADMINS
  // ==========================
  const ADMIN_1 = {
    fullname: "Kapanira Frank",
    email: "kapanira@gmail.com",
    password: "kapanira123",
  };

  const ADMIN_2 = {
    fullname: "Edward Mwale",
    email: "Edward@gmail.com",
    password: "Mwale222",
  };

  // ==========================
  // AUTO LOGIN SESSION
  // ==========================
  useEffect(() => {
    const savedUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    if (savedUser) {
      setUser(savedUser);

      if (
        savedUser.email === ADMIN_1.email ||
        savedUser.email === ADMIN_2.email
      ) {
        setIsAdmin(true);
      }
    }
  }, []);

  // ==========================
  // REGISTER
  // ==========================
  const registerUser = () => {
    if (
      !fullname ||
      !registerEmail ||
      !registerPassword
    ) {
      alert("Fill all fields");
      return;
    }

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    users.push({
      fullname,
      email: registerEmail,
      password: registerPassword,
    });

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    alert("Registration Successful");

    setFullname("");
    setRegisterEmail("");
    setRegisterPassword("");

    setPage("login");
  };

  // ==========================
  // LOGIN
  // ==========================
  const loginUser = () => {
    localStorage.removeItem("currentUser");

    // ADMIN 1
    if (
      email === ADMIN_1.email &&
      password === ADMIN_1.password
    ) {
      const adminUser = {
        fullname: ADMIN_1.fullname,
        email: ADMIN_1.email,
      };

      setUser(adminUser);
      setIsAdmin(true);

      localStorage.setItem(
        "currentUser",
        JSON.stringify(adminUser)
      );

      setPage("dashboard");

      setEmail("");
      setPassword("");

      return;
    }

    // ADMIN 2
    if (
      email === ADMIN_2.email &&
      password === ADMIN_2.password
    ) {
      const adminUser = {
        fullname: ADMIN_2.fullname,
        email: ADMIN_2.email,
      };

      setUser(adminUser);
      setIsAdmin(true);

      localStorage.setItem(
        "currentUser",
        JSON.stringify(adminUser)
      );

      setPage("dashboard");

      setEmail("");
      setPassword("");

      return;
    }

    // NORMAL USER
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const found = users.find(
      (u) =>
        u.email === email &&
        u.password === password
    );

    if (found) {
      setUser(found);
      setIsAdmin(false);

      localStorage.setItem(
        "currentUser",
        JSON.stringify(found)
      );

      setPage("dashboard");

      setEmail("");
      setPassword("");
    } else {
      alert("Invalid Credentials");
    }
  };

  // ==========================
  // LOGOUT
  // ==========================
  const logout = () => {
    localStorage.removeItem("currentUser");

    setUser(null);
    setIsAdmin(false);

    setPage("home");
  };

  // ==========================
  // ADD PROJECT
  // ==========================
  const addProject = () => {
    if (
      !projectName ||
      !funding ||
      !duration ||
      !location
    ) {
      alert("Fill all fields");
      return;
    }

    const newProject = {
      projectName,
      funding: Number(funding),
      duration: Number(duration),
      location,
    };

    setProjects([...projects, newProject]);

    setProjectName("");
    setFunding("");
    setDuration("");
    setLocation("");
  };

  // ==========================
  // DELETE PROJECT
  // ==========================
  const deleteProject = (index) => {
    const updated =
      projects.filter((_, i) => i !== index);

    setProjects(updated);
  };

  // ==========================
  // UPDATE PROJECT
  // ==========================
  const updateProject = (
    index,
    field,
    value
  ) => {
    const updated = [...projects];

    updated[index][field] =
      field === "projectName" ||
      field === "location"
        ? value
        : Number(value);

    setProjects(updated);
  };

  // ==========================
  // FEEDBACK
  // ==========================
  const submitFeedback = () => {
    if (!user) {
      alert("Please login first");
      return;
    }

    if (!feedback) {
      alert("Write feedback");
      return;
    }

    const all =
      JSON.parse(localStorage.getItem("feedbacks")) || [];

    all.push({
      user: user.email,
      feedback,
      date: new Date().toLocaleString(),
    });

    localStorage.setItem(
      "feedbacks",
      JSON.stringify(all)
    );

    setFeedback("");

    alert("Feedback Submitted");
  };

  // ==========================
  // CHART
  // ==========================
  const chartData = {
    labels: projects.map((p) => p.projectName),

    datasets: [
      {
        label: "Funding (MWK Millions)",
        data: projects.map((p) => p.funding),
        backgroundColor: "#1e90ff",
        borderRadius: 8,
      },
    ],
  };

  // ==========================
  // UI
  // ==========================
  return (
    <div className="app">

      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:Arial;
        }

        html, body, #root{
          width:100%;
          height:100%;
        }

        body{
          background:#eef3f9;
          overflow-x:hidden;
        }

        .app{
          min-height:100vh;
          display:flex;
          flex-direction:column;
        }

        /* NAVBAR */
        header{
          position:fixed;
          top:0;
          left:0;
          width:100%;
          height:70px;
          background:#0b1f3a;
          display:flex;
          justify-content:space-between;
          align-items:center;
          padding:0 40px;
          z-index:1000;
        }

        .logo{
          color:white;
          font-size:28px;
          font-weight:bold;
        }

        nav{
          display:flex;
          gap:25px;
        }

        nav span{
          color:white;
          cursor:pointer;
          font-weight:bold;
          transition:0.3s;
        }

        nav span:hover{
          color:#1e90ff;
        }

        /* HERO */
        .hero{
          height:100vh;
          display:flex;
          justify-content:center;
          align-items:center;
          text-align:center;
          color:white;
          background:
          linear-gradient(
            rgba(0,0,0,0.6),
            rgba(0,0,0,0.7)
          ),
          url("https://images.unsplash.com/photo-1497366754035-f200968a6e72")
          center/cover;
        }

        .hero h1{
          font-size:60px;
          margin-bottom:20px;
        }

        .hero p{
          font-size:22px;
          margin-bottom:25px;
        }

        /* BUTTONS */
        button{
          background:#1e90ff;
          color:white;
          border:none;
          padding:12px 18px;
          border-radius:8px;
          cursor:pointer;
          font-weight:bold;
          transition:0.3s;
        }

        button:hover{
          background:#0066cc;
        }

        /* CONTAINER */
        .container{
          padding:100px 30px 40px;
          flex:1;
        }

        /* FORM */
        .form-box{
          background:white;
          max-width:450px;
          margin:auto;
          padding:25px;
          border-radius:12px;
          box-shadow:0 0 10px rgba(0,0,0,0.1);
        }

        input, textarea{
          width:100%;
          padding:12px;
          margin:10px 0;
          border:1px solid #ccc;
          border-radius:8px;
        }

        /* DASHBOARD */
        .dashboard-grid{
          display:grid;
          grid-template-columns:
          repeat(auto-fit,minmax(250px,1fr));
          gap:20px;
          margin-bottom:25px;
        }

        .card{
          background:white;
          padding:25px;
          border-radius:12px;
          box-shadow:0 0 10px rgba(0,0,0,0.1);
        }

        .chart-box{
          background:white;
          padding:25px;
          border-radius:12px;
          margin-top:20px;
          box-shadow:0 0 10px rgba(0,0,0,0.1);
        }

        /* TABLE */
        table{
          width:100%;
          border-collapse:collapse;
          margin-top:20px;
          background:white;
        }

        table th{
          background:#0b1f3a;
          color:white;
          padding:14px;
        }

        table td{
          padding:12px;
          border:1px solid #ddd;
          text-align:center;
        }

        iframe{
          width:100%;
          height:400px;
          border:none;
          border-radius:12px;
          margin-top:20px;
        }

        footer{
          background:#0b1f3a;
          color:white;
          text-align:center;
          padding:15px;
        }

        @media(max-width:768px){

          .hero h1{
            font-size:35px;
          }

          nav{
            gap:12px;
            font-size:14px;
          }

          header{
            padding:0 15px;
          }
        }
      `}</style>

      {/* NAVBAR */}
      <header>

        <div className="logo">
          CDF System
        </div>

        <nav>

          <span onClick={() => setPage("home")}>
            Home
          </span>

          {!user && (
            <>
              <span onClick={() => setPage("register")}>
                Register
              </span>

              <span onClick={() => setPage("login")}>
                Login
              </span>
            </>
          )}

          {user && (
            <>
              <span onClick={() => setPage("dashboard")}>
                Dashboard
              </span>

              <span onClick={() => setPage("feedback")}>
                Feedback
              </span>

              <span onClick={logout}>
                Logout
              </span>
            </>
          )}
        </nav>
      </header>

      {/* HOME */}
      {page === "home" && (
        <div className="hero">
          <div>
            <h1>
              CDF Transparency System
            </h1>

            <p>
              Smart Monitoring & Analytics Platform
            </p>

            <button
              onClick={() => setPage("register")}
            >
              Get Started
            </button>
          </div>
        </div>
      )}

      {/* REGISTER */}
      {page === "register" && (
        <div className="container">
          <div className="form-box">

            <h2>Register</h2>

            <input
              type="text"
              placeholder="Full Name"
              value={fullname}
              onChange={(e) =>
                setFullname(e.target.value)
              }
            />

            <input
              type="email"
              placeholder="Email"
              value={registerEmail}
              onChange={(e) =>
                setRegisterEmail(e.target.value)
              }
            />

            <input
              type="password"
              placeholder="Password"
              value={registerPassword}
              onChange={(e) =>
                setRegisterPassword(e.target.value)
              }
            />

            <button onClick={registerUser}>
              Register
            </button>

          </div>
        </div>
      )}

      {/* LOGIN */}
      {page === "login" && (
        <div className="container">
          <div className="form-box">

            <h2>Login</h2>

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <button onClick={loginUser}>
              Login
            </button>

          </div>
        </div>
      )}

      {/* DASHBOARD */}
      {page === "dashboard" && user && (
        <div className="container">

          {/* CARDS */}
          <div className="dashboard-grid">

            <div className="card">
              <h2>Total Projects</h2>
              <h1>{projects.length}</h1>
            </div>

            <div className="card">
              <h2>Total Funding</h2>

              <h1>
                MWK{" "}
                {projects.reduce(
                  (a, b) => a + b.funding,
                  0
                )}M
              </h1>
            </div>

            <div className="card">
              <h2>User</h2>

              <h3>
                {user.fullname || user.email}
              </h3>
            </div>
          </div>

          {/* CHART */}
          <div className="chart-box">

            <h2>
              Project Funding Analytics
            </h2>

            <Bar data={chartData} />

          </div>

          {/* GOOGLE MAP */}
          <div className="chart-box">

            <h2>Project Location Map</h2>

            <iframe
              title="map"
              src="https://maps.google.com/maps?q=malawi&t=&z=6&ie=UTF8&iwloc=&output=embed"
            ></iframe>

          </div>

          {/* ADMIN PANEL */}
          {isAdmin && (
            <div className="chart-box">

              <h2>
                Admin Project Management
              </h2>

              <input
                placeholder="Search Project..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

              <div className="dashboard-grid">

                <input
                  placeholder="Project Name"
                  value={projectName}
                  onChange={(e) =>
                    setProjectName(e.target.value)
                  }
                />

                <input
                  placeholder="Funding"
                  value={funding}
                  onChange={(e) =>
                    setFunding(e.target.value)
                  }
                />

                <input
                  placeholder="Duration"
                  value={duration}
                  onChange={(e) =>
                    setDuration(e.target.value)
                  }
                />

                <input
                  placeholder="Location"
                  value={location}
                  onChange={(e) =>
                    setLocation(e.target.value)
                  }
                />

              </div>

              <button onClick={addProject}>
                Add Project
              </button>

              {/* TABLE */}
              <table>

                <thead>
                  <tr>
                    <th>Project</th>
                    <th>Funding</th>
                    <th>Duration</th>
                    <th>Location</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {projects
                    .filter((p) =>
                      p.projectName
                        .toLowerCase()
                        .includes(
                          search.toLowerCase()
                        )
                    )
                    .map((p, index) => (
                      <tr key={index}>

                        <td>
                          {editIndex === index ? (
                            <input
                              value={p.projectName}
                              onChange={(e) =>
                                updateProject(
                                  index,
                                  "projectName",
                                  e.target.value
                                )
                              }
                            />
                          ) : (
                            p.projectName
                          )}
                        </td>

                        <td>
                          {editIndex === index ? (
                            <input
                              value={p.funding}
                              onChange={(e) =>
                                updateProject(
                                  index,
                                  "funding",
                                  e.target.value
                                )
                              }
                            />
                          ) : (
                            `MWK ${p.funding}M`
                          )}
                        </td>

                        <td>
                          {editIndex === index ? (
                            <input
                              value={p.duration}
                              onChange={(e) =>
                                updateProject(
                                  index,
                                  "duration",
                                  e.target.value
                                )
                              }
                            />
                          ) : (
                            `${p.duration} Months`
                          )}
                        </td>

                        <td>
                          {editIndex === index ? (
                            <input
                              value={p.location}
                              onChange={(e) =>
                                updateProject(
                                  index,
                                  "location",
                                  e.target.value
                                )
                              }
                            />
                          ) : (
                            p.location
                          )}
                        </td>

                        <td>

                          {editIndex === index ? (
                            <button
                              onClick={() =>
                                setEditIndex(null)
                              }
                            >
                              Save
                            </button>
                          ) : (
                            <button
                              onClick={() =>
                                setEditIndex(index)
                              }
                            >
                              Edit
                            </button>
                          )}

                          <button
                            style={{
                              marginLeft: "10px",
                              background: "red",
                            }}
                            onClick={() =>
                              deleteProject(index)
                            }
                          >
                            Delete
                          </button>

                        </td>
                      </tr>
                    ))}

                </tbody>
              </table>
            </div>
          )}

          {/* FEEDBACKS */}
          <div className="chart-box">

            <h2>User Feedback</h2>

            {(JSON.parse(
              localStorage.getItem("feedbacks")
            ) || []).map((f, i) => (
              <div
                key={i}
                style={{
                  borderBottom:
                    "1px solid #ddd",
                  padding: "10px 0",
                }}
              >
                <b>{f.user}</b>
                <p>{f.feedback}</p>
                <small>{f.date}</small>
              </div>
            ))}

          </div>
        </div>
      )}

      {/* FEEDBACK */}
      {page === "feedback" && user && (
        <div className="container">

          <div className="form-box">

            <h2>Submit Feedback</h2>

            <textarea
              rows="6"
              placeholder="Write your feedback..."
              value={feedback}
              onChange={(e) =>
                setFeedback(e.target.value)
              }
            />

            <button onClick={submitFeedback}>
              Submit Feedback
            </button>

          </div>
        </div>
      )}

      {/* ACCESS DENIED */}
      {(page === "dashboard" ||
        page === "feedback") &&
        !user && (
        <div className="container">

          <div className="form-box">

            <h2>Access Denied</h2>

            <p>
              Please register and login first.
            </p>

            <button
              onClick={() => setPage("login")}
            >
              Go To Login
            </button>

          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer>
        © 2026 CDF Transparency System | Malawi
      </footer>

    </div>
  );
}
