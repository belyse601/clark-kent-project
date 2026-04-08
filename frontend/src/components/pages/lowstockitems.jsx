import React from "react";
import Box from "../Box";

function LowStockItems() {
  const data = [
    { name: "Item A", sku: "SKU001", stock: 5, reorder: 10 },
    { name: "Item B", sku: "SKU002", stock: 8, reorder: 15 },
  ];

  return (
    <Box title="Low Stock Items">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="px-4 py-2 text-left">Product</th>
            <th className="px-4 py-2 text-left">SKU</th>
            <th className="px-4 py-2 text-left">Stock</th>
            <th className="px-4 py-2 text-left">Reorder</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, i) => (
            <tr key={i} className="border-b last:border-b-0"> 
              <td className="px-4 py-2 ">{item.name}</td>
              <td className="px-4 py-2">{item.sku}</td>
              <td className="px-4 py-2">{item.stock}</td>
              <td className="px-4 py-2">{item.reorder}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Box>
  );
}

export default LowStockItems;