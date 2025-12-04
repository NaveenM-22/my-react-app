import React, { useEffect, useState } from "react";
import SubChildComponent from "./subChildComponent";

const ChildComponent = (props) => {
  const [data, setData] = useState([
    { id: 1, name: "task 1", completed: true },
    { id: 2, name: "task 2", completed: false },
  ]);
  const [list, setList] = useState("kkkkkkkkk");
  // set Data is an function used to update the data
  // temporary storage state
  //
  const { dynamicSlug, title } = props; // props?.dynamicSlug  //destructing

  useEffect(() => {
    console.log("lllllll", data);
    if (data?.name == "naveen") {
      setList("kamaliGta");
    }
    if (data?.age == 30) {
      setList("praveen age is 30");
    }
  }, [data]); //dependency array  //data changes the useEffect calls

  return (
    <div>
      <div>
        <input
          type="text"
          value={list}
          onChange={(e) => setList(e.target.value)}
        />
        <button
          onClick={() => setData([...data, { name: list, id: Date.now() }])}
        >
          Add
        </button>
      </div>
      {data?.map((list) => {
        return (
          <div
            style={{
              background: list?.completed ? "green" : "red",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <p>{list.name}</p>
            <div style={{ display: "flex", gap: "10px" }}>
              <p
                onClick={() => {
                  setData((prevData) => {
                    return prevData.filter((item) => item.id !== list.id);
                  });
                }}
                style={{ textDecoration: "underline", cursor: "pointer" }}
              >
                delete
              </p>
              <p
                onClick={() => {
                  setData((prevData) => {
                    return prevData.map((item) => {
                      if (item.id === list.id) {
                        return { ...item, completed: !item.completed };
                      }
                      return item;
                    });
                  });
                }}
                style={{ textDecoration: "underline", cursor: "pointer" }}
              >
                {list?.completed ? "un complete" : "complete"}
              </p>
            </div>
          </div>
        );
      })}
      <SubChildComponent />
    </div>
  );
};

export default ChildComponent;
