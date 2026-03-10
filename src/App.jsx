import { Suspense, lazy } from "react";
import { Outlet } from "react-router-dom";
import "./App.css";

const Header = lazy(() => import("../components/Header.jsx"));

const App = () => {
  return (
    <div className="app">
      <Suspense fallback={<div className="center">Loading…</div>}>
        <Header />
      </Suspense>

      <main className="app__main">
        <Suspense fallback={<div className="center">Loading…</div>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
};

export default App;
