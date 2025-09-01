import React, { useState, useEffect } from "react";

const Header = ({ data }) => {
  const [username, setUsername] = useState("Admin");

  useEffect(() => {
    if (data && data.firstName) {
      setUsername(data.firstName);
    } else {
      setUsername("Admin");
    }
  }, [data]);
  const logOutUser = () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "/login";
  };

  return (
    <div className="flex items-end justify-between">
      <h1 className="text-2xl text-white font-medium">
        Hello <br />{" "}
        <span className="text-3xl font-semibold text-white">{username}</span>
      </h1>
      <button
        onClick={logOutUser}
        className="bg-red-500 text-lg font-medium text-white px-5 py-2 rounded-md"
      >
        Log Out
      </button>
    </div>
  );
};
export default Header;
