import React, { useRef, useEffect } from "react";

const ImageScrollEffect = ({ imageUrl }) => {
  const imageRef = useRef(null);

  useEffect(() => {
    const image = imageRef.current;

    const handleScroll = () => {
      const { top, left, width, height } = image.getBoundingClientRect();
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      const x = (left + width) / windowWidth;
      const y = (top + height) / windowHeight;

      image.style.transform = `translate(${-x * 50}px, ${-y * 50}px)`;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return <img src={imageUrl} ref={imageRef} alt="Scroll effect image" />;
};

export default ImageScrollEffect;