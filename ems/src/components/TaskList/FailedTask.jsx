import React from "react";
const FailedTask = ({ task }) => {
  if (!task) return null;
  return (
    <div className="flex-shrink-0 h-full w-[300px] bg-gradient-to-br from-green-400 to-blue-400 p-6 rounded-2xl shadow-lg border border-white-300">
      <div className="flex justify-between items-center">
        <h3 className="bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wide shadow">
          {task.category || "high"}
        </h3>
        <h4 className="text-xs text-gray-100 font-medium">{task.date}</h4>
      </div>
      <h2 className="mt-6 text-xl font-bold text-white">{task.title}</h2>
      <p className="mt-2 text-sm text-white">{task.description}</p>
      <div className="mt-6">
        <button
          className="w-full bg-red-600  hover:bg-red-700   text-white py-2 px-4 rounded-lg font-semibold shadow cursor-not-allowed "
          disabled
        >
          Failed
        </button>
      </div>
    </div>
  );
};
export default FailedTask;
