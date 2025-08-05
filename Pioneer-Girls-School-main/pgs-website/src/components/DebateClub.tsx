import React from "react";

const DebateClub: React.FC = () => {
  return (
    <section className="space-y-10 px-4 py-8 bg-slate-200">
      {/* Hero Image with Overlay Text */}
      <div
        className="relative h-[400px] md:h-[550px] bg-center bg-no-repeat bg-cover rounded-2xl shadow-md"
        style={{
          backgroundImage: "url('/debateclub.webp')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-3xl md:text-4xl font-serif text-center">
            Debate Club
          </h1>
        </div>
      </div>

      {/* Card Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Card 1 */}
        <div className="bg-white rounded-xl shadow-md p-6 space-y-3">
          <h3 className="text-xl font-semibold text-center">Critical Thinking</h3>
          <p>
            The Debate Club sharpens students' ability to analyze topics from multiple perspectives,
            fostering logical reasoning, evidence-based argumentation, and thoughtful reflection.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-xl shadow-md p-6 space-y-3">
          <h3 className="text-xl font-semibold text-center">Public Speaking</h3>
          <p>
            Through regular debates and speaking exercises, members build confidence, clarity, and
            eloquence—essential skills for both academic and real-world success.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-xl shadow-md p-6 space-y-3">
          <h3 className="text-xl font-semibold text-center">Team Collaboration</h3>
          <p>
            Debate is not only individual performance—it’s teamwork. Members learn to build cohesive
            arguments, support teammates, and think on their feet during rebuttals and cross-examinations.
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-xl shadow-md p-6 space-y-3">
          <h3 className="text-xl font-semibold text-center">Competition & Leadership</h3>
          <p>
            Students participate in inter-school tournaments, internal mock debates, and lead discussion
            forums—gaining experience, recognition, and leadership growth along the way.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DebateClub;
