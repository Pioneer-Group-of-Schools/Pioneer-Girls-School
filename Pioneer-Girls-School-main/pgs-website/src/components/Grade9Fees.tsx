

export default function Grade9Fees() {
  return (
    <section
      className="text-white text-start h-[80vh]"
      style={{
        backgroundImage:
          "linear-gradient(0deg, rgba(42, 44, 46, 0.51), rgba(42, 44, 46, 0.51)), url('/sciencelab.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between px-4 py-32">
        {/* Left Column: Title and Description */}
        <div className="w-full lg:w-2/3 mb-10 lg:mb-0 justify-center md:mt-20">
          <h1 className="text-4xl md:text-5xl font-bold text-center lg:text-left text-[#f4a024]">
            GRADE 9 FEES
          </h1>
          <p className="text-lg md:text-xl font-semibold mt-4 text-center lg:text-left text-gray-100">
            AT PIONEER GIRLS JUNIOR ACADEMY, THERE ARE NO HIDDEN FEES AND CHARGES
          </p>
        </div>

        {/* Right Column: Action Buttons */}
        <div className="w-full lg:w-1/3 flex flex-col items-center justify-center gap-6 md:mt-20">
          <a
            href="https://www.pioneergirlsjunioracademy.co.ke/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-900 hover:bg-blue-800 text-white font-bold text-xl md:text-2xl py-3 px-6 rounded-lg transition shadow-md text-center"
          >
            VISIT PIONEER GIRLS JUNIOR ACADEMY
          </a>

          <a
            href="https://www.pioneergirlsjunioracademy.co.ke/Discover-Our-Friendly-Fees/Grade-9-Fees/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-900 hover:bg-blue-800 text-white font-bold text-xl md:text-2xl py-3 px-6 rounded-lg transition shadow-md text-center"
          >
            FIND OUT MORE ABOUT GRADE 9 FEES
          </a>
        </div>
      </div>
    </section>
  );
}
