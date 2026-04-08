import React from "react";

function Box({ title, children }) {
  return (
    <div className="border rounded-lg shadow-sm bg-white">
      <h2 className="p-4 font-semibold border-b">{title}</h2>
      <div className="p-4">
        {children}
      </div>
    </div>
  );
}

export default Box;