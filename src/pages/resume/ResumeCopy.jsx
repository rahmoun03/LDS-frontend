import React from 'react';

const Resume = () => {
  return (
    <div 
      className="w-[1920px] h-[1080px] bg-[url('/resume/bg00.png')] text-black font-sans p-10 overflow-hidden "
      style={{ backgroundSize: 'cover', backgroundAttachment: 'fixed' }}
    >
      <div className="flex">
        {/* Left Section */}
        <div className="w-[35%] pr-6 flex flex-col gap-6">
          {/* Profile */}
          <div className="flex items-center gap-4">
            <img src="/images/avatars/default.jpg" alt="Profile" className="w-28 h-28 rounded-full border-3 border-t-0 border-orange-500" />
            <div>
              <h1 className="text-4xl font-bold">Ayoub</h1>
              <p className="text-orange-600 text-xl font-semibold">Senior Software Engineer</p>
            </div>
          </div>

          {/* Bio */}
          <div>
            <h2 className="bg-white text-xl font-semibold text-orange-500 mb-2">Bio</h2>
            <p className=" p-4 rounded shadow">
              Abderazzak est rigoureux, patient et passionné par les systèmes critiques. Il respecte profondément le code existant et prend le temps de bien comprendre avant d’agir.
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="bg-white text-xl font-semibold text-orange-500 mb-2">Education</h2>
            <div className=" p-4 rounded shadow">
              <p><strong>FSTG Marrakech</strong><br />2022 – 2023<br />Licence en Science Informatique répartie</p>
              <p className="mt-4"><strong>EMSI Marrakech</strong><br />2023 – 2025<br />Diplôme d'ingénieur</p>
            </div>
          </div>

          {/* Attestations */}
          <div>
            <h2 className="bg-white text-xl font-semibold text-orange-500 mb-2">Attestations</h2>
            <div className=" p-4 rounded shadow">
              <p><strong>Développement Agile & à Scrum</strong><br />2022 – 2023</p>
              <p className="mt-4"><strong>Java et Programmation Orientée Objet</strong><br />2023 – 2025</p>
            </div>
          </div>

          {/* Skills */}
          <div>
            <h2 className="bg-white text-xl font-semibold text-orange-500 mb-2">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {["React.js", "Deployments", "JavaScript", "Python", "Docker", "HTML", "Leadership", "Tailwindcss"].map(skill => (
                <span key={skill} className="bg-blue-900 text-white px-3 py-1 rounded-full text-sm">{skill}</span>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <h2 className="bg-white text-xl font-semibold text-orange-500 mb-2">Langues</h2>
            <ul className="list-disc pl-5">
              <li><strong>Anglais</strong> : Intermédiaire avancé</li>
              <li><strong>Français</strong> : Avancé</li>
              <li><strong>Arabe</strong> : Avancé</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="mt-4">
            <div className="bg-orange-500 text-white p-4 text-center rounded-md font-semibold">
              Contact@laedxdigitalstudio.com
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-[65%]">
          <h2 className="bg-white text-2xl font-bold text-orange-600 mb-4">Experience Professionnelle</h2>
          <div className="flex gap-4">
            {/* Main Experience */}
            <div className="w-1/2  p-4 rounded shadow">
              <h3 className="text-lg font-bold text-blue-900 mb-2">Expériences adaptées à vos besoins.</h3>
              {[1, 2].map((_, i) => (
                <div key={i} className="mb-6">
                  <p className="font-semibold">Développeuse Full Stack Java / Angular</p>
                  <p className="text-sm">Orange Business Services | 2021 – 2023</p>
                  <ul className="list-disc pl-5 text-sm mt-2">
                    <li>Développement de services backend en Java Spring Boot</li>
                    <li>Intégration de Keycloak pour la gestion des identités</li>
                    <li>Frontend Angular pour portails client</li>
                    <li>CI/CD via Gitlab & Jenkins, conformité CMMI</li>
                  </ul>
                  <p className="text-xs italic mt-2">« Fiable, claire dans sa communication, et toujours soucieuse de livrer un code propre et documenté. »</p>
                </div>
              ))}
            </div>

            {/* Complementary Experience */}
            <div className="w-1/2  p-4 rounded shadow">
              <h3 className="bg-white text-lg font-bold text-blue-900 mb-2">Parcours complémentaire</h3>
              {[1, 2].map((_, i) => (
                <div key={i} className="mb-6">
                  <p className="font-semibold">Développeuse Java / Intégration</p>
                  <p className="text-sm">Orange Business Services | 2019 – 2020</p>
                  <ul className="list-disc pl-5 text-sm mt-2">
                    <li>Participation à un projet de gestion de maintenance industrielle</li>
                    <li>Mise en place de flux d’échange inter-applicatifs</li>
                    <li>Mapping de données métier & documentation technique</li>
                  </ul>
                  <p className="text-xs italic mt-2">« Fiable, claire dans sa communication, et toujours soucieuse de livrer un code propre et documenté. »</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume;
