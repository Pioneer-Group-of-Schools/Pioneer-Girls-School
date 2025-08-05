import React, { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const siteStructure = [
  {
    title: "About",
    children: [
      { name: "Our History", path: "/inspire/history" },
      { name: "Leadership", path: "/inspire/leadership" },
    ],
  },
  {
    title: "Pathways",
    children: [
      { name: "STEM", path: "/stem" },
      { name: "Social Sciences", path: "/social-sciences" },
      { name: "Arts & Sports", path: "/arts-sports" },
      { name: "Aviation", path: "/aviation" },
      { name: "Marine", path: "/marine" },
      { name: "Artificial Intelligence", path: "/AI" },
      { name: "Tailored Pathways", path: "/pathways/tailormade" },
    ],
  },
  {
    title: "Student Life",
    children: [
      { name: "Soccer", path: "/student-life/soccer" },
      { name: "Swimming", path: "/student-life/swimming" },
      { name: "Basketball", path: "/student-life/basketball" },
      { name: "Golf", path: "/student-life/golf" },
    //   { name: "Art Club", path: "/student-life/art-club" },
    //   { name: "Science Club", path: "/student-life/science-club" },
    //   { name: "Debate Club", path: "/student-life/debate-club" },
    ],
  },
  {
    title: "Boarding Life",
    children: [
      { name: "Dorm Life", path: "/boarding-life/dorm-life" },
      { name: "Dance Life", path: "/boarding-life/dance-life" },
    //   { name: "Health & Wellness", path: "/boarding-life/health-wellness" },
    //   { name: "Security", path: "/boarding-life/security" },
    //   { name: "St. John Ambulance", path: "/boarding-life/st-john-ambulance" },
      { name: "Nursing Care", path: "/boarding-life/nursing-care" },
      { name: "Chaplaincy", path: "/boarding-life/chaplaincy" },
    ],
  },
  {
    title: "Join Us",
    children: [
      { name: "Join Grade 9", path: "/join-us/grade-9" },
      { name: "Join Grade 10", path: "/join-us/grade-10" },
      { name: "Join Form 2", path: "/join-us/form-2" },
      { name: "Join Form 3", path: "/join-us/form-3" },
      { name: "Join Form 4", path: "/join-us/form-4" },
      { name: "Enquire", path: "/join-us/enquire" },
    ],
  },
  {
    title: "Fees",
    children: [
      { name: "Grade 9", path: "/fees/grade-9" },
      { name: "Grade 10", path: "/fees/grade-10" },
      { name: "Form 2", path: "/fees/form-2" },
      { name: "Form 3", path: "/fees/form-3" },
      { name: "Form 4", path: "/fees/form-4" },
      { name: "Terms & Conditions", path: "/fees/terms-conditions" },
    ],
  },
  {
    title: "Other Pages",
    children: [
      { name: "Be Inspired", path: "/be-inspired" },
      { name: "Get Access", path: "/get-access" },
      { name: "Calendar", path: "/calendar" },
      { name: "Student Access", path: "/student-access" },
      { name: "Staff Access", path: "/staff-access" },
      { name: "Location", path: "/our-location" },
      { name: "Privacy Policy", path: "/privacy-policy" },
      { name: "Disclaimer", path: "/disclaimer" },
    ],
  },
];

const SiteMap: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-slate-900">
      <h1 className="text-4xl font-serif text-center mb-6">Site Map</h1>
      <p className="text-center text-lg text-blue-900 mb-8">
        Please use the navigation element below to view the entire site map.
      </p>

      <div className="bg-slate-200 border rounded-lg shadow">
        {siteStructure.map((section, idx) => (
          <div key={idx} className="border-b">
            <button
              onClick={() => toggle(idx)}
              className="w-full flex justify-between items-center px-4 py-3 text-left text-blue-900 font-medium hover:bg-gray-100"
            >
              <span>{section.title}</span>
              {openIndex === idx ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
            </button>
            {openIndex === idx && (
              <ul className="pl-8 pr-4 pb-4 space-y-1 text-sm text-gray-700">
                {section.children.map((item, i) => (
                  <li key={i}>
                    <Link to={item.path} className="hover:text-blue-900">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SiteMap;
