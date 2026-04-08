import React from 'react'

function Cstockcategories(props) {
  return (
    <div>
      <div className="border-2 border-black w- rounded-lg shadow-md">
        <div >
        <h1 className="border-b-2 border-black text-center py-3 font-semibold">{props.title}</h1>
        </div>
        <div >
            <h2 className="p-17 text-center text-x1 font-bold ">{props.categories}</h2>
            </div>
      </div>
    </div>
  )
}

export default Cstockcategories
