import React from "react";
const CompleteTask = ({ task }) => {
  if (!task) return null;
  return (
    <div className="flex-shrink-0 h-full w-[300px] bg-gradient-to-br from-yellow-200 via-yellow-300 to-orange-200 p-6 rounded-2xl shadow-lg border border-yellow-300">
      <div className="flex justify-between items-center">
        <h3 className="bg-green-700 text-white text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wide shadow">
          {task.category || "high"}
        </h3>
        <h4 className="text-xs text-gray-700 font-medium">{task.date}</h4>
      </div>
      <h2 className="mt-6 text-xl font-bold text-yellow-900">{task.title}</h2>
      <p className="mt-2 text-sm text-yellow-800">{task.description}</p>
      <div className="mt-6">
        <button
          className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-semibold shadow cursor-not-allowed hover:bg-green-700 transition-colors "
          disabled
        >
          Completed
        </button>
      </div>
    </div>
  );
};
export default CompleteTask;
