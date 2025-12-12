import { useState } from "react";

interface nameProp {
  names: string[];
  headingStr: string;
  onSelectName: (item: string) => void;
}

export function ListGroup({ names, headingStr, onSelectName }: nameProp) {
  const [selectedIndex, setIndex] = useState(-1);

  return (
    <>
      <h1>{headingStr}</h1>
      {/* {} */}
      {/* <button type="button" className="btn btn-info"> */}
        {names.map((name, index) => (
          <button
            className={
              selectedIndex === index
                ? "btn btn-info active"
                : "btn btn-info"
            }
            key={name}
            onClick={() => {
              setIndex(index);
              onSelectName(name);
            }}
          >
            {name}
          </button>
        ))}
      {/* </button> */}
    </>
  );
}
