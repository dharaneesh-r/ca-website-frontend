import Image from "next/image";
import React from "react";

const BreakLine = () => {
  return (
    <div className="fixed inset-0 -z-50 w-full h-full overflow-hidden">
      <Image
        src="/breakline.svg"
        alt="breakline"
        fill
        className="object-cover"
        priority
      />
    </div>
  );
};

export default BreakLine;
