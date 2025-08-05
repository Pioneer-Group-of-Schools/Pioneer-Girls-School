import React from 'react';
import { Link } from 'react-router-dom';

const Leadership: React.FC = () => {
  return (
    <section className="min-h-screen bg-slate-200 py-20 px-6">
      {/* Header Section */}
      <div className="container mx-auto px-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
          Inspired Leadership
        </h1>
        <div className="h-1 w-24 bg-blue-900 rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto space-y-24">
        {/* Principal Section */}
        <div className="bg-white rounded-xl shadow-lg flex flex-col md:flex-row overflow-hidden items-center">
          <div className="md:w-1/2">
            <img
              src="/principal.webp"
              alt="Principal Pioneer Girls"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:w-1/2 p-8 text-center md:text-left">
            <h3 className="text-2xl font-bold text-gray-900">Mrs. Kongo</h3>
            <p className="text-lg text-[#f4a024] font-semibold">Principal, Pioneer Girls</p>
            <p className="text-md text-gray-500 mb-4">Since 2016</p>
            <p className="text-gray-700 text-md leading-relaxed">
              At Pioneer Girls, we offer an unparalleled educational experience designed to challenge, inspire, and empower. Our rigorous academic programs, state-of-the-art facilities, and dedicated faculty foster an environment where every student can achieve their full potential. We believe in nurturing not just intellect, but also character, creativity, and a global perspective.
            </p>
          </div>
        </div>

        {/* Deputy Principal Section */}
        <div className="bg-white rounded-xl shadow-lg flex flex-col md:flex-row overflow-hidden items-center">
          <div className="md:w-1/2">
            <img
              src="/deputy-principal.webp"
              alt="Deputy Principal Pioneer Girls"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:w-1/2 p-8 text-center md:text-left">
            <h3 className="text-2xl font-bold text-gray-900">Mr. Kuria</h3>
            <p className="text-lg text-[#f4a024] font-semibold">Deputy Principal, Pioneer Girls</p>
            <p className="text-md text-gray-500 mb-4">Since 2016</p>
            <p className="text-gray-700 text-md leading-relaxed">
              "As Deputy Principal, I have the privilege of working closely with our exceptional students and dedicated staff every day. Here, we're not just about textbooks and exams; we're about fostering a community where every student feels valued, challenged, and supported. Our commitment to academic excellence is unwavering, but we also believe in nurturing well-rounded individuals."
            </p>
          </div>
        </div>
      </div>
      {/* Call to Action Section */}
      <div className="mt-20">
        <div className="container mx-auto px-4 text-center md:text-left">
          <Link
            to="/pathways"
            className="inline-block text-[#F4A024] hover:text-white bg-[#13365e] border border-[#f4a024] font-bold text-lg px-8 py-4 rounded-lg hover:bg-[#f4a024] transition-colors shadow-md"
          >
            INSPIRED PATH
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Leadership;

