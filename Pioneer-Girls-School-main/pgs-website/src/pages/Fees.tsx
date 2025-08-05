
import { Link } from 'react-router-dom';

const feesData = [
  { title: 'Grade 9 Fees', url: '/fees/grade-9' },
  { title: 'Grade 10 Fees', url: '/fees/grade-10' },
  { title: 'Form Two Fees', url: '/fees/form-2' },
  { title: 'Form Three Fees', url: '/fees/form-3' },
  { title: 'Form Four Fees', url: '/fees/form-4' },
];

export default function FeesCards() {
  return (
    <section className="bg-slate-200 text-gray-800">
      {/* Title */}
      <div className="max-w-6xl mx-auto px-4 py-12 text-start">
        <h1 className="text-3xl md:text-5xl font-extrabold text-[#f4a024] mb-4">
          Pioneer Girls School Fees
        </h1>
        <div className="my-4 h-1 w-24  bg-white opacity-80"></div>

        <p className="text-xl font-medium text-gray-600 mt-5">
          Secure your daughter's future with our budget-friendly fees that provide unparalleled opportunities.
        </p>
      </div>
      <div className="w-full overflow-hidden h-[60vh] relative lg:bg-fixed bg-scroll">
        <img
          src="/feespiggy.webp"
          alt="Fees Banner"
          className="object-contain w-full h-full"
          style={{ backgroundColor: '#fdddd5ff' }}
        />
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {feesData.map((fee, index) => (
          <Link
            key={index}
            to={fee.url}
            className="block bg-[#f4a024] hover:bg-gray-200 opacity-80 transition rounded-xl p-6 shadow-md text-center font-bold text-lg text-gray-800 hover:shadow-lg"
          >
            {fee.title}
          </Link>
        ))}
      </div>
    </section>
  );
}
