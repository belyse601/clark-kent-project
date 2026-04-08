import React from 'react'
import { Link } from 'react-router-dom'

function Navigation() {
  return (
    <div className="w-64 h-screen bg-purple-600 text-white p-6">
      <div className="flex flex-col gap-4">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/inventory">Inventory</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/suppliers">Suppliers</Link>
        <Link to="/settings">Settings</Link>
      </div>
    </div>
  );
}
export default Navigation
