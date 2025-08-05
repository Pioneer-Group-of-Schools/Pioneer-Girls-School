import React from "react";

const ArtClub: React.FC = () => {
  return (
    <section className="space-y-10 px-4 py-8 bg-slate-200">
      {/* Hero Image with Overlay Text */}
      <div
        className="relative h-[400px] md:h-[550px] bg-center bg-no-repeat bg-cover rounded-2xl shadow-md"
        style={{
          backgroundImage: "url('/artclub.webp')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-3xl md:text-4xl font-serif text-center">
            Art Club
          </h1>
        </div>
      </div>

      {/* Card Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Card 1 */}
        <div className="bg-white rounded-xl shadow-md p-6 space-y-3">
          <h3 className="text-xl font-semibold text-center">Creative Expression</h3>
          <p>
            The Art Club offers students a safe space to express their emotions and ideas through painting,
            drawing, sculpting, and other creative mediums. It’s a nurturing space for experimentation and
            self-discovery.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-xl shadow-md p-6 space-y-3">
          <h3 className="text-xl font-semibold text-center">Skill Development</h3>
          <p>
            Members are guided through various techniques and styles—from classical drawing to modern
            abstract art—helping them improve their craftsmanship while expanding their artistic vocabulary.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-xl shadow-md p-6 space-y-3">
          <h3 className="text-xl font-semibold text-center">Exhibitions & Projects</h3>
          <p>
            Students work on collaborative murals, personal portfolios, and school-wide exhibitions that
            showcase their progress and creativity. These projects build confidence and community pride.
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-xl shadow-md p-6 space-y-3">
          <h3 className="text-xl font-semibold text-center">Art for Social Impact</h3>
          <p>
            Beyond aesthetics, the Art Club uses art to raise awareness and advocate for important causes,
            inspiring students to make a difference through visual storytelling.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ArtClub;
