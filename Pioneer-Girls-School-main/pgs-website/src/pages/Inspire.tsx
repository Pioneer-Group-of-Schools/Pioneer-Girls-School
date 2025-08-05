import { useNavigate } from "react-router-dom";

export default function Inspire() {
  const navigate = useNavigate();

  const handleOurHistoryClick = () => {
    navigate("/inspire/history");
  };

  return (
    <section>
      {/* Section 1 */}
      <div
        className="relative min-h-screen bg-cover bg-center text-white bg-scroll lg:bg-fixed"
        style={{ backgroundImage: `url('/inspiredacademic.webp')` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black opacity-50 z-0"></div>

        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg mb-10">
            We Transform Girls into Leaders
          </h2>
        </div>
      </div>

      {/* Section 2 */}
      <div
        className="relative min-h-screen bg-cover bg-center text-white bg-scroll lg:bg-fixed"
        style={{ backgroundImage: `url('/inspirepageart.webp')` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black opacity-50 z-0"></div>

        <div className="relative z-10 flex flex-col items-center justify-center md:flex-row min-h-screen px-6 text-center">
          <span className="font-light text-2xl md:text-4xl tracking-wide max-w-4xl text-left">
            At Pioneer Girls School, we are dedicated to empowering our girls to become agents of positive change and influential leaders of tomorrow.
            <br className="hidden md:block" />
            We invite you to join our community and be a part of shaping a brighter future for your daughters.
          </span>

          <button
            onClick={handleOurHistoryClick}
            className="mt-12 text-2xl md:text-4xl px-8 py-4 text-white rounded-full hover:bg-transparent bg-[#f4a024] border border-white shadow-lg transition"
          >
            Our History
          </button>
        </div>
      </div>
    </section>
  );
}
