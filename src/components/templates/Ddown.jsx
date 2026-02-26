import React from "react";

function Ddown({ name1, drop,func }) {
  return (
    <div className="select">
      {/* Home.jsx meh jo func prop heh jab usme change ayega */}
      <select defaultValue="0" onChange={func} name="" id="">
        {/* disabled makes this option unselectable */}
        {/* ye heh first option(unSelectable) */}
        <option value="0" disabled>
          {name1}
        </option>
        {/* dropdown menu ka syntax 👇 */}
        {drop.map((e, i) => (
          <option key={i} value={e} >
            {e}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Ddown;
