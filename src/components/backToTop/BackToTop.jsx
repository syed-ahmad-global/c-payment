import React, {useEffect, useState} from "react";
import "./backToTop.css";

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
      <div
          className={`back-to-top ${isVisible ? "show" : ""}`}
          onClick={scrollToTop}
      >
        <i className="fal fa-arrow-up"/>
      </div>
  );
};

export default BackToTop;
