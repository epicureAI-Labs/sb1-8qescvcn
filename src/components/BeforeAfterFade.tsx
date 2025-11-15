import React, { useEffect, useState } from 'react';

interface BeforeAfterFadeProps {
  beforeImage: string;
  afterImage: string;
  beforeText?: string;
  afterText?: string;
  interval?: number;
}

const BeforeAfterFade: React.FC<BeforeAfterFadeProps> = ({
  beforeImage,
  afterImage,
  beforeText = 'Before',
  afterText = 'After',
  interval = 4000,
}) => {
  const [showBefore, setShowBefore] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setShowBefore((prev) => !prev);
    }, interval);
    return () => clearInterval(timer);
  }, [interval]);

  return (
    <div className="flex flex-col h-full">
      <div className="relative flex-grow rounded-lg overflow-hidden shadow-lg w-full">
        {/* Before Image */}
        <img
          src={beforeImage}
          alt="Before"
          className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${
            showBefore ? 'opacity-100' : 'opacity-0'
          }`}
          loading="lazy"
        />
        {/* After Image */}
        <img
          src={afterImage}
          alt="After"
          className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${
            showBefore ? 'opacity-0' : 'opacity-100'
          }`}
          loading="lazy"
        />
      </div>

      {/* Text below image */}
      <div className="mt-3 text-center">
        <div className="text-slate-700 font-semibold">{showBefore ? beforeText : afterText}</div>
      </div>
    </div>
  );
};

export default BeforeAfterFade;
