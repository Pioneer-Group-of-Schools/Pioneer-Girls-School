import React from "react";

const Security: React.FC = () => {
  return (
    <section
      className="flex items-center justify-center min-h-[600px] lg:h-[1000px] px-4 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0, 0, 0, 0.76), rgba(0, 0, 0, 0.38)), url('/security3.webp')",
      }}
    >
      <div className="max-w-4xl text-center">
        <h1
          className="text-[#f4a024] text-lg md:text-3xl lg:text-4xl font-serif"
          style={{ fontFamily: "Times New Roman, serif" }}
        >
          We prioritize the safety and security of our students, staff, and visitors through a comprehensive and proactive approach. The security measures are designed to create a secure learning environment where everyone can focus on education without concerns about safety.
        </h1>
      </div>
    </section>
  );
}
export default Security;