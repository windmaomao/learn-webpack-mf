import React from "react";

const PageB = () => {
  const onPrefetch = () => {
    import('pagea/App')
  }

  return (
    <div
      style={{
        margin: "10px",
        padding: "10px",
        textAlign: "center",
        backgroundColor: "cyan",
      }}
    >
      <h1>Page B - v1</h1>
      <button onClick={onPrefetch}>prefetch page A</button>
    </div>
  );
};

export default PageB;
