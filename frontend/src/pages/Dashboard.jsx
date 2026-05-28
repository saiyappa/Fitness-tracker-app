import { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from "chart.js";

import API_URL from "../api";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

function Dashboard() {

  const [user, setUser] = useState({});
  const [active, setActive] = useState("profile");

  const userId = localStorage.getItem("userId");
  const [progressData, setProgressData] = useState([]);
const [weight, setWeight] = useState("");

// add progress
const addProgress = async () => {
  try {
    await axios.post(`${API_URL}/api/progress`, {
      userId,
      weight
    });

    alert("Progress added");
    fetchProgress();

  } catch (err) {
    console.log(err);
  }
};

// fetch progress
const fetchProgress = async () => {
  try {
    const res = await axios.get(
      `${API_URL}/api/progress/${userId}`
    );
    setProgressData(res.data);
  } catch (err) {
    console.log(err);
  }
};

// load data
useEffect(() => {
  fetchProgress();
}, []);
  

  // fetch user data
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `${API_URL}/api/users/${userId}`
        );
        setUser(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchUser();
  }, [userId]);

  const handleLogout = () => {
    localStorage.removeItem("userId");
    window.location.href = "/";
  };

  const [workoutData, setWorkoutData] = useState({
    category: "",
    exerciseName: "",
    sets: "",
    reps: "",
    duration: ""
  });
  
  const [workouts, setWorkouts] = useState([]);
  
  // handle input
  const handleWorkoutChange = (e) => {
    setWorkoutData({ ...workoutData, [e.target.name]: e.target.value });
  };
  
  // add workout
  const addWorkout = async () => {
    try {
      await axios.post(`${API_URL}/api/workouts`, {
        ...workoutData,
        userId
      });
  
      alert("Workout added");
  
      fetchWorkouts();
  
    } catch (err) {
      console.log(err);
    }
  };
  
  // fetch workouts
  const fetchWorkouts = async () => {
    try {
      const res = await axios.get(
        `${API_URL}/api/workouts/${userId}`
      );
      setWorkouts(res.data);
    } catch (err) {
      console.log(err);
    }
  };
  
  // load workouts
  useEffect(() => {
    fetchWorkouts();
  }, []); 

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>FitTrack 💪</h2>

        <button onClick={() => setActive("profile")}>Profile</button>
        <button onClick={() => setActive("workout")}>Workout</button>
        <button onClick={() => setActive("progress")}>Progress</button>
        <button onClick={handleLogout}>Logout</button>
      </div>

      {/* MAIN CONTENT */}
      <div className="content">

        {active === "profile" && (
          <div className="profile">
            <h2>Profile</h2>
            <img
              src={`${API_URL}/uploads/${user.profileImage}`}
              alt=""
              width="150"
            />
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Height: {user.height}</p>
            <p>Weight: {user.weight}</p>
          </div>
        )}

        {active === "workout" && (
  <div className="workout">

    <h2>Add Workout</h2>

    <input name="category" placeholder="Category" onChange={handleWorkoutChange} />
    <input name="exerciseName" placeholder="Exercise" onChange={handleWorkoutChange} />
    <input name="sets" placeholder="Sets" onChange={handleWorkoutChange} />
    <input name="reps" placeholder="Reps" onChange={handleWorkoutChange} />
    <input name="duration" placeholder="Duration (min)" onChange={handleWorkoutChange} />

    <button onClick={addWorkout}>Add Workout</button>

    <h3>My Workouts</h3>

    {workouts.map((w, i) => (
      <div key={i} className="workout-card">
        <p>{w.category} - {w.exerciseName}</p>
        <p>{w.sets} sets × {w.reps} reps</p>
        <p>Duration: {w.duration} min</p>
        <p>Calories: {w.caloriesBurned}</p>
      </div>
    ))}

  </div>
)}

{active === "progress" && (
  <div className="progress">

    <h2>Track Your Progress</h2>

    <input
      placeholder="Enter weight"
      value={weight}
      onChange={(e) => setWeight(e.target.value)}
    />

    <button onClick={addProgress}>Add</button>

    <div className="chart">

      <Line
        data={{
          labels: progressData.map((p) =>
            new Date(p.date).toLocaleDateString()
          ),
          datasets: [
            {
              label: "Weight",
              data: progressData.map((p) => p.weight),
              borderColor: "#ff7e5f",
              fill: false
            }
          ]
        }}
      />

    </div>

  </div>
)}

      </div>

    </div>
  );
}

export default Dashboard;