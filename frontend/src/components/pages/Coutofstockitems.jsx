import React from 'react'

function Coutofstockitems(props) {
  return (
    <div>
      <div className="border-2 border-black w-60 rounded-lg shadow-md">
        <div >
        <h1 className="border-b-2 border-black text-center py-3 font-semibold">{props.title}</h1>
        </div>
        <div >
            <h2 className="p-4 text-center text-x1 font-bold ">{props.amount}</h2>
            </div>
      </div>
    </div>
  )
}

export default Coutofstockitems
