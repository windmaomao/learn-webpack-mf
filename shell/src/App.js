import React, { Suspense, useState } from "react";
const PageA = React.lazy(() => import("pagea/App"));
const PageB = React.lazy(() => import("pageb/PageB"));

const App = () => {
  const [displayed, setDisplayed] = useState(false);

  const onPrefetch = () => {
    import("pagea/App");
  };

  const onDisplay = () => {
    setDisplayed(true);
  };

  return (
    <div>
      <div
        style={{
          margin: "10px",
          padding: "10px",
          textAlign: "center",
          backgroundColor: "greenyellow",
        }}
      >
        <h1>Shell</h1>
        <button onClick={onPrefetch}>prefetch page A</button>
        <button onClick={onDisplay}>display page A</button>
      </div>
      {displayed && (
        <Suspense fallback={"loading page a..."}>
          <PageA />
        </Suspense>
      )}
      <Suspense fallback={"loading page b..."}>
        <PageB />
      </Suspense>
    </div>
  );
};

export default App;
