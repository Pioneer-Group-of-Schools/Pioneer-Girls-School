import React from "react";

const HealthAndWellness: React.FC = () => {
  return (
    <section
      className="h-[1000px] flex flex-wrap p-2 bg-center bg-no-repeat bg-cover"
      style={{
        backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.71), rgba(0, 0, 0, 0.38)),url('/healthwellness.webp')",
      }}
    >
      <div className="w-full flex items-center justify-center px-4">
        <div className="max-w-4xl text-center">
          <h1 className="text-xl md:text-4xl font-serif text-white">
            We are aware that a healthy student is better equipped to succeed academically and personally —
            that is why we prioritize our students’ mental wellbeing.
          </h1>
        </div>
      </div>
    </section>
  );
};

export default HealthAndWellness;