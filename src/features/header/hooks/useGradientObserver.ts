import { useEffect, useState } from "react";

const useGradientObserver = () => {
  const [showGradient, setShowGradient] = useState(true);

  useEffect(() => {
    const trailerSection = document.querySelector("#trailer-section");
    if (!trailerSection) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setShowGradient(entry.isIntersecting);
        });
      },
      { threshold: 0.25 },
    );
    observer.observe(trailerSection);

    return () => observer.disconnect();
  }, []);

  return { showGradient };
};

export default useGradientObserver;
