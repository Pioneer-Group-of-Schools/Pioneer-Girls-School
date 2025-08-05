import React from 'react';
import { Link } from 'react-router-dom';

const History: React.FC = () => {
  return (
    <div className="bg-slate-200">
      {/* Header Section */}
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-2">
          Inspired History
        </h1>
        <div className="h-1.5 w-24 bg-blue-900 rounded-full"></div>
      </div>

      {/* Background Image with Text Overlay in 2x2 layout */}
      <div
        className="relative bg-cover bg-center bg-fixed min-h-[700px] py-20"
        style={{ backgroundImage: `url("/tractor.webp")` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black opacity-60" />

        {/* Content container */}
        <div className="relative container mx-auto px-4 h-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">

            {/* Row 1 Left Side (Top Left) */}
            <div className="text-white text-lg md:text-xl space-y-6 self-start md:max-w-[90%]">
              <p>
                Pioneer Girls School emerged in response to the growing need for
                outstanding private high school education for girls in Murang'a County.
              </p>
              <p>
                Known for its distinguished boys' boarding education (St Paul Thomas
                Academy & Pioneer School), the school's administration boldly
                expanded into this new domain.
              </p>
              <p>
                Motivated by the parents and alumni of Pioneer School, we have
                embarked on a mission to establish a premier school for girls
                aspiring to pursue careers in Science, Technology, Engineering, and
                Mathematics (STEM).
              </p>
              <p>
                Since opening its doors, the school's administration has been
                continually inspired and has never looked back.
              </p>
            </div>

            {/* Spacer div to push the next row down */}
            <div className="hidden md:block" />
            {/* Mobile-only divider */}
            <div className="block md:hidden h-4 bg-slate-200 mt-4 rounded-full" />

            {/* Row 2 Right Side (Bottom Right) */}
            <div className="text-white text-lg md:text-xl space-y-6 self-end md:col-start-2 md:max-w-[90%] mt-12 md:mt-10">
              <p>
                Pioneer Girls School is nestled and surrounded by large acreage of
                pineapple farms in Thika that have been around since the 1910s.
              </p>
              <p>
                But prior to the establishment of the school, the property once
                housed Braeburn Imani School in the early 2000s before their
                departure in the mid-2010s.
              </p>
              <p>
                Thereafter, Pioneer Girls School opened its doors on the spacious
                75-acre property in the year 2016.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="mt-20">
        <div className="container mx-auto px-4 text-center md:text-left">
          <Link
            to="/inspire/leadership"
            className="inline-block text-[#F4A024] hover:text-white bg-[#13365e] border border-[#f4a024] font-bold text-lg px-8 py-4 rounded-lg hover:bg-[#f4a024] transition-colors shadow-md mb-20"
          >
            OUR LEADERSHIP
          </Link>
        </div>
      </div>
    </div>
  );
};

export default History;
