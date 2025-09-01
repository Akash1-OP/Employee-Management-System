import React, { useState, useContext } from "react";
import Login from "./components/Auth/login";
import EmployeeDashboard from "./components/Deshboard/EmployeeDashboard";
import AdminDeshbord from "./components/Deshboard/AdminDeshbord";
import { setLocalStorage } from "./utils/localStorag";
import { AuthContext } from "./context/AuthProvider";

const App = () => {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const { authData } = useContext(AuthContext);

  // useEffect(() =>{
  //   const loggeInUser = localStorage.getItem('loggedInUser')
  //   if (loggeInUser){
  //     const userData = JSON.parse(loggeInUser)
  //     setUser(userData.role)
  //     setLoggedInUserData(userData.data)
  //   }
  // },)

  const handleLogin = (email, password) => {
    if (email === "admin@example.com" && password === "123") {
      setUser({ role: "admin" });
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));
    } else if (authData) {
      const employee = authData.employees.find(
        (e) => e.email === email && e.password === password
      );
      if (employee) {
        setUser({ ...employee, role: "employee" });
        setLoggedInUserData(employee);
        localStorage.setItem("loggedInUser", JSON.stringify({ role: "employee" }));
      } else {
        alert("Invalid credentials");
      }
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {user?.role === "admin" ? (
        <AdminDeshbord />
      ) : user?.role === "employee" ? (
        <EmployeeDashboard data={loggedInUserData} />
      ) : null}
    </>
  );
};

export default App;