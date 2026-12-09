import Home from "@/pages/Home";
import Detail from "@/pages/Detail";
import { useState, useEffect } from "react";

function getRoute(): string {
  if (typeof window === "undefined") return "/";
  return window.location.pathname || "/";
}

export default function App() {
  const [route, setRoute] = useState(getRoute());
  const [fadeState, setFadeState] = useState<"in" | "out">("in");

  const navigateTo = (newRoute: string) => {
    if (fadeState === "out") return;
    setFadeState("out");
    setTimeout(() => {
      setRoute(newRoute);
      setTimeout(() => setFadeState("in"), 50);
    }, 600);
  };

  useEffect(() => {
    const onPopState = () => navigateTo(getRoute());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const originalPushState = window.history.pushState.bind(window.history);
    window.history.pushState = function (...args) {
      originalPushState(...args);
      navigateTo(getRoute());
    };
    return () => {
      window.history.pushState = originalPushState;
    };
  }, []);

  return (
    <div style={{ fontFamily: '"SF Pro", system-ui, -apple-system, sans-serif' }}>
      {route === "/stay" ? <Detail fadeState={fadeState} /> : <Home fadeState={fadeState} />}
    </div>
  );
}
