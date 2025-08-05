import React from 'react';
import { motion } from 'framer-motion';

interface InfoCardProps {
  title: string;
  description: string;
  imageSrc: string;
  link?: string;
}

const InfoCard: React.FC<InfoCardProps> = ({ title, description, imageSrc, link }) => (
  <motion.div
    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
    whileHover={{ scale: 1.02 }}
    transition={{ type: 'spring', stiffness: 300 }}
  >
    <img
      src={imageSrc}
      alt={title}
      className="w-full h-60 object-cover"
    />
    <div className="p-6">
      <h3 className="text-xl font-semibold text-[#093056] mb-2">{title}</h3>
      <p className="text-gray-700 mb-4">{description}</p>
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-[#f4a024] hover:text-yellow-500 font-medium transition-colors duration-200"
        >
          Learn More →
        </a>
      )}
    </div>
  </motion.div>
);

const SocialSciencesPathway: React.FC = () => {
  const subjects = [
    {
      title: "Advanced English",
      description: "Develop advanced English language skills including literature analysis, critical writing, and communication. This course prepares students for higher education and careers requiring strong English proficiency.",
      imageSrc: "/english.webp",
      link: "https://kicd.ac.ke/wp-content/uploads/2024/07/English-Grade-10-June-2024.pdf"
    },
    {
      title: "Literature in English",
      description: "Explore classic and contemporary literature, develop analytical skills, and understand literary devices. Students engage with poetry, prose, and drama from diverse cultural backgrounds.",
      imageSrc: "/literature.webp",
      link: "https://kicd.ac.ke/wp-content/uploads/2024/07/Literature-in-English-Grade-10-June-2024.pdf"
    },
    {
      title: "Kiswahili Kipevu",
      description: "Advanced Kiswahili language studies focusing on grammar, composition, and oral communication. Strengthen proficiency in Kenya's national language through comprehensive language practice.",
      imageSrc: "/kiswahili.webp",
      link: "https://kicd.ac.ke/wp-content/uploads/2024/07/Fasihi-ya-Kiswahili-Grade-10-June-2024.pdf"
    },
    {
      title: "Fasihi ya Kiswahili",
      description: "Study Swahili literature including traditional and modern works. Analyze poetry, novels, and plays while developing appreciation for East African literary traditions.",
      imageSrc: "/fasihi.webp",
      link: "https://kicd.ac.ke/wp-content/uploads/2024/07/Fasihi-ya-Kiswahili-Grade-10-June-2024.pdf"
    },
    {
      title: "Foreign Languages",
      description: "Choose from Arabic, French, German, or Mandarin. Develop international communication skills and cultural awareness through comprehensive language learning programs.",
      imageSrc: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&h=300&fit=crop",
      link: "https://kicd.ac.ke/wp-content/uploads/2024/07/Mandarin-Grade-10-June-2024.pdf"
    },
    {
      title: "History and Citizenship",
      description: "Explore historical events, understand civic responsibilities, and develop critical thinking about society. Learn about local and global history while building citizenship awareness.",
      imageSrc: "/history2.webp",
      link: "https://kicd.ac.ke/wp-content/uploads/2024/07/History-and-Citizenship-Grade-10-June-2024.pdf"
    },
    {
      title: "Geography",
      description: "Study physical and human geography, environmental systems, and spatial relationships. Develop map skills and understanding of global geographical processes.",
      imageSrc: "/geography3.webp",
      link: "https://kicd.ac.ke/wp-content/uploads/2024/07/Geography-Grade-10-June-2024.pdf"
    },
    {
      title: "Religious Education",
      description: "Choose from Christian, Islamic, or Hindu Religious Education. Explore moral values, religious teachings, and ethical principles that guide personal and social conduct.",
      imageSrc: "/biblecomp.webp",
      link: "https://kicd.ac.ke/wp-content/uploads/2024/07/CRE-Grade-10-June-2024-1.pdf"
    },
    {
      title: "Business Studies",
      description: "Learn fundamental business concepts, entrepreneurship, economics, and management principles. Develop practical skills for the modern business environment.",
      imageSrc: "/business.webp",
      link: "https://kicd.ac.ke/wp-content/uploads/2024/07/Business-Studies-Grade-10-June-2024.pdf"
    }
  ];

  const additionalLanguageLinks = [
    { name: "French", link: "https://kicd.ac.ke/wp-content/uploads/2024/07/French-Grade-10-June-2024.pdf" },
    { name: "Arabic", link: "https://kicd.ac.ke/wp-content/uploads/2024/07/Arabic-Grade-10-June-2024.pdf" },
    { name: "German", link: "https://kicd.ac.ke/wp-content/uploads/2024/07/German-Grade-10-June-2024.pdf" },
    { name: "HRE", link: "https://kicd.ac.ke/wp-content/uploads/2024/07/HRE-Grade-10-June-2024.pdf" },
    { name: "IRE", link: "https://kicd.ac.ke/wp-content/uploads/2024/07/IRE-Grade-10-June-2024.pdf" }
  ];

  return (
    <div className="min-h-screen bg-slate-200">
      {/* Hero Section */}
      <div 
        className="relative h-[100vh] bg-cover bg-center bg-no-repeat flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(rgba(6, 26, 63, 0.4), rgba(22, 46, 97, 0.4)), url('/geography2.webp')`
        }}
      >
        <motion.div 
          className="text-center text-white px-4 z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
           WELCOME TO THE SOCIAL SCIENCES SCHOOL
          </h1>
        </motion.div>
      </div>

      {/* Message Section */}
        <div className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-slate-300">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-start md:space-x-12">
              {/* Dean's Message */}
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="md:w-1/2 space-y-6 mb-12 md:mb-0"
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 leading-tight">
                  MESSAGE FROM THE DEAN
                </h2>
                <div className="w-24 h-1.5 bg-[#f4a024] rounded-full"></div>
                <div className="text-lg text-gray-700 space-y-4">
                  <p>
                    As the Dean of Academics at Pioneer Girls School, I am proud to emphasize the importance of social sciences in our curriculum. These studies equip our students with critical thinking skills, a deeper understanding of societal dynamics, and a passion for community engagement. We encourage our students to explore diverse perspectives and develop the ability to contribute positively to society.
                  </p>
                  <p>Details of each subject area are provided below.</p>
                  <p className="font-medium">Best regards,</p>
                  <p className="font-semibold text-blue-900">Dean of Academics</p>
                </div>
              </motion.div>
  
              {/* Head of School's Message */}
              <motion.div
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="md:w-1/2 space-y-6"
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 leading-tight md:whitespace-nowrap">
                  MESSAGE FROM THE HEAD OF STEM SCHOOL
                </h2>
                <div className="w-24 h-1.5 bg-[#f4a024] rounded-full"></div>
                <div className="text-lg text-gray-700 space-y-4">
                  <p>
                   At Pioneer Girls school, senior students interested in Social Sciences subject areas and careers, will be required to select 2 subjects below 

                  </p>
                  <p>Details of each subject area are provided below.</p>
                  <p className="font-medium">Best regards,</p>
                  <p className="font-semibold text-blue-900">Head of School</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        {/* Introduction */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#093056] mb-6">
            Choose Your Academic Journey
          </h2>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto">
            The Social Sciences pathway opens doors to careers in education, journalism, law, diplomacy, 
            social work, and public service. Select subjects that align with your interests and career goals.
          </p>
        </motion.div>

        {/* Subject Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {subjects.map((subject, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
            >
              <InfoCard
                title={subject.title}
                description={subject.description}
                imageSrc={subject.imageSrc}
                link={subject.link}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Resources */}
        <motion.div 
          className="bg-white rounded-2xl shadow-lg p-8 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-[#093056] mb-6 text-center">
            Additional subjects
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {additionalLanguageLinks.map((resource, index) => (
              <a
                key={index}
                href={resource.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#f4a024] hover:bg-[#bfd5ee] text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 transform hover:scale-105"
              >
                {resource.name} program
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer CTA */}
      <section className="md:bg-gradient-to-r from-blue-900 via-[#13365e] to-slate-800 bg-slate-800 py-16 px-6">
        <div className="max-w-4xl mx-auto text-center text-white px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-[#f4a024] mb-4">
            Ready to explore other pathways?
          </h2>
          <p className="text-xl mb-8 leading-relaxed">
            Discover more career pathways and find the perfect fit for your interests and goals.
          </p>
          <a
              href="/arts-sports"
              className="inline-block bg-[#F4A024] text-white px-8 py-4 mt-10 rounded-lg font-bold text-lg hover:bg-[#13365e] transition-colors duration-200 transform hover:scale-105 border border-slate-200 font-serif"
            >
              ARTS & SPORTS SCIENCE →
            </a>
        </div>
      </section>
    </div>
  );
};

export default SocialSciencesPathway;