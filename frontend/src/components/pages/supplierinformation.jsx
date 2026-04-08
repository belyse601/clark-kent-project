import React from 'react'
import Box from '../Box';

function Supplierinformation() {
  const data = [
    {  name: "ABC Suplies", contact: "John", status: "active" },
    {  name: "Global traders", contact: "Maria", status: "active "},
  ];

  return (
    <Box title="Supplier Information">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="px-4 py-2 text-left">Supplier Name</th>
            <th className="px-4 py-2 text-left">Contact</th>
            <th className="px-4 py-2 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((suplier, i) => (
            <tr key={i} className="border-b last:border-b-0">
              
              <td className="px-4 py-2">{suplier.name}</td>
              <td className="px-4 py-2">{suplier.contact}</td>
              <td className="px-4 py-2">{suplier.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Box>
  );
}


export default Supplierinformation
