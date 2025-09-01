import React from "react";

const AcceptTask = ({ task }) => {
  if (!task) return null;
  return (
    <div className="flex-shrink-0 h-full w-[300px] bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 p-6 rounded-2xl shadow-lg border border-blue-300">
      <div className="flex justify-between items-center">
        <h3 className="bg-blue-700 text-white text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wide shadow">
          {task.category || "high"}
        </h3>
        <h4 className="text-xs text-gray-700 font-medium">{task.date}</h4>
      </div>
      <h2 className="mt-6 text-xl font-bold text-blue-900">{task.title}</h2>
      <p className="mt-2 text-sm text-blue-800">{task.description}</p>
      <div className="flex justify-between mt-6 gap-2">
        <button className="bg-green-600 hover:bg-green-700 transition-colors text-white py-2 px-4 rounded-lg text-sm font-semibold shadow">
          Mark as Completed
        </button>
        <button className="bg-red-600 hover:bg-red-700 transition-colors text-white py-2 px-4 rounded-lg text-sm font-semibold shadow">
          Mark as Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
