import React from "react";
const AllTask = ({task} ) => {
  if (!task) return null;
  const authData = useContext(AuthContext)


  return (
    <div className="bg-[#1c1c1c] h-48 overflow-auto  p-5 rounded mt-5">
      <div className="bg-red-400 mb-2 py-2 px-4 flex justify-between rounded ">
        <h3 className="w-1/5"> Employee Name</h3>
        <h3 className="w-1/5">New Task</h3>
        <h5 className="w-1/5">Active Task</h5>
        <h5 className="w-1/5">Complete Task</h5>
        <h5 className="w-1/5"> Failed</h5>
      </div>
      <div>
        {authData.empoloyees.map(function(task){
        return <div className="bg-red-400 mb-2 py-2 px-4 flex justify-between rounded ">
        <h3 className="w-1/5">{task.firstName}</h3>
        <h3 className="w-1/5">{elam.newTask}</h3>
        <h5 className="w-1/5">{elam.active}</h5>
        <h5 className="w-1/5">{elam.completed}</h5>
        <h5 className="w-1/5"> {elam.failed}</h5>
      </div>
        })}
      

     </div>
  </div>
  );
};
export default AllTask;
