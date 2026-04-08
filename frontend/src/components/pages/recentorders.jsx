import React from "react";
import Box from "../Box";

function RecentOrders() {
  const data = [
    { id: "#1001", name: "John", status: "Shipped", date: "01/15" },
    { id: "#1002", name: "Maria", status: "Pending", date: "01/16" },
  ];

  return (
    <Box title="Recent Orders">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="px-4 py-2 text-left">ID</th>
            <th className="px-4 py-2 text-left">Customer</th>
            <th className="px-4 py-2 text-left">Status</th>
            <th className="px-4 py-2 text-left">Date</th>
          </tr>
        </thead>
        <tbody>
          {data.map((order, i) => (
            <tr key={i} className="border-b last:border-b-0">
              <td className="px-4 py-2">{order.id}</td>
              <td className="px-4 py-2">{order.name}</td>
              <td className="px-4 py-2">{order.status}</td>
              <td className="px-4 py-2">{order.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Box>
  );
}

export default RecentOrders;