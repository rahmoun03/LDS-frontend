export default function CandidateCard({ candidate }) {
  return (
    <div className="bg-white border rounded-xl p-4 shadow-md flex flex-col gap-3 w-full">
      <div className="flex justify-between">
        <div>
          <h3 className="font-bold text-blue-900">{candidate.name}</h3>
          <p className="text-gray-500">{candidate.title}</p>
        </div>
        <button className="text-gray-400 hover:text-gray-600">🔖</button>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-lg font-medium">{candidate.years}</p>
        <div className="flex flex-col items-center">
          <div className="relative w-12 h-12">
            <svg className="w-full h-full">
              <circle
                cx="24"
                cy="24"
                r="20"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="4"
              />
              <circle
                cx="24"
                cy="24"
                r="20"
                fill="none"
                stroke="#0ea5e9"
                strokeWidth="4"
                strokeDasharray={`${candidate.match * 1.26} 126`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-sm">
              {candidate.match}%
            </span>
          </div>
          <p className="text-xs text-gray-400">Matching</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {candidate.skills.map((skill, i) => (
          <span
            key={i}
            className="bg-blue-100 text-blue-900 px-2 py-1 rounded-full text-xs"
          >
            {skill}
          </span>
        ))}
      </div>

      <button className="bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-md mt-auto">
        Check profile →
      </button>
    </div>
  );
}
