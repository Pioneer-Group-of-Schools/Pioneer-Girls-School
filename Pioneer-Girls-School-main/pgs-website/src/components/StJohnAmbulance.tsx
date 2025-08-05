import React from "react";

const StJohnAmbulance: React.FC = () => {
  return (
    <section className="space-y-10 px-4 py-8 bg-slate-200">
      {/* Tagline */}
      <div className="text-center">
        <p className="text-lg md:text-xl font-serif">
          We empower students with life-saving skills, compassion, and a commitment to serving others.
        </p>
      </div>

      {/* Hero Image */}
      <div
        className="h-[400px] md:h-[100vh] bg-center bg-no-repeat bg-cover rounded-2xl shadow-md bg-fixed"
        style={{
          backgroundImage: "url('/stjohns.webp')",
        }}
      ></div>

      {/* Card Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Card 1 */}
        <div className="bg-white rounded-xl shadow-md p-6 space-y-3">
          <h3 className="text-xl font-semibold text-center">First Aid Training</h3>
          <p>
            We offer comprehensive first aid training sessions where students learn essential skills such as CPR,
            wound care, fracture management, and emergency response protocols. These skills are valuable in both
            everyday situations and emergencies.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-xl shadow-md p-6 space-y-3">
          <h3 className="text-xl font-semibold text-center">Emergency Preparedness</h3>
          <p>
            Our club focuses on preparing students to handle various emergency scenarios with confidence and
            efficiency. Through simulations and drills, students practice assessing situations, providing immediate
            care, and coordinating with emergency services.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-xl shadow-md p-6 space-y-3">
          <h3 className="text-xl font-semibold text-center">Community Service</h3>
          <p>
            We believe in giving back to the community. Our club organizes first aid workshops for schools, local
            organizations, and community events, spreading awareness and empowering more individuals with life-saving
            knowledge.
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-xl shadow-md p-6 space-y-3">
          <h3 className="text-xl font-semibold text-center">Leadership and Teamwork</h3>
          <p>
            Members of the St. John's Ambulance Club develop leadership skills by taking on roles such as first aid
            trainers, event coordinators, and emergency response team leaders. They work collaboratively to ensure
            the safety and well-being of others in diverse settings.
          </p>
        </div>
      </div>
    </section>
  );
};

export default StJohnAmbulance;
