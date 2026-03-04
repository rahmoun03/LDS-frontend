import React from 'react';

const DEFAULT_LIKED = [
  {
    id: 'l1',
    candidate_first_name: 'Amina',
    roles: 'Frontend Engineer',
    role_experience: 3,
    avatar: 'https://i.pravatar.cc/100?img=12'
  },
  {
    id: 'l2',
    candidate_first_name: 'Youssef',
    roles: 'Backend Developer',
    role_experience: 5,
    avatar: 'https://i.pravatar.cc/100?img=15'
  },
  {
    id: 'l3',
    candidate_first_name: 'Sara',
    roles: 'Full Stack Developer',
    role_experience: 2,
    avatar: ''
  },
];

const DEFAULT_EXPLORE = [
  {
    id: 'e1',
    candidate_first_name: 'Khalid',
    roles: 'Data Engineer',
    role_experience: 4,
    avatar: 'https://i.pravatar.cc/100?img=25'
  },
  {
    id: 'e2',
    candidate_first_name: 'Imane',
    roles: 'Mobile Developer',
    role_experience: 1,
    avatar: 'https://i.pravatar.cc/100?img=31'
  },
  {
    id: 'e3',
    candidate_first_name: 'Omar',
    roles: 'DevOps Engineer',
    role_experience: 6,
    avatar: ''
  },
];

export const ProfileListSection = ({
  likedProfiles,
  exploreProfiles = DEFAULT_EXPLORE,
  onViewAllLiked,
  onViewAllExplore,
  maxItems = 5,
}) => {
  const renderItem = (p, keyPrefix, idx) => {
    const name = p?.first_name;
    const role = p?.last_name;
    const exp = p?.email
    const avatar = p?.avatar || p?.image;

    console.log('this is the likes profile : ', likedProfiles)
    return (
      <li key={`${keyPrefix}-${p?.id ?? idx}`} className="py-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-full bg-gray-100 border border-gray-200 overflow-hidden flex items-center justify-center shrink-0">
            {avatar ? (
              <img src={avatar} alt={name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-[11px] text-gray-500 font-semibold">
                {String(name).slice(0, 2).toUpperCase()}
              </span>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">{name}</p>
            {/* <p className="text-xs text-gray-600 truncate">
              {role} • {exp}
            </p> */}
            <p className="text-xs text-gray-600 truncate">
              {exp}
            </p>
          </div>
        </div>
      </li>
    );
  };

  return (
    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Liked Profiles */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-gray-900">Liked Profiles</h4>
          {Array.isArray(likedProfiles) && likedProfiles.length > maxItems && (
            <button
              type="button"
              onClick={onViewAllLiked}
              className="text-xs font-semibold text-primary-600 hover:text-primary-700"
            >
              View all
            </button>
          )}
        </div>

        <ul className="divide-y divide-gray-100">
          {(likedProfiles?.slice(0, maxItems) ?? []).map((p, idx) =>
            renderItem(p, 'liked', idx)
          )}
          {(!likedProfiles || likedProfiles.length === 0) && (
            <li className="py-3">
              <p className="text-xs text-gray-500">No liked profiles yet.</p>
            </li>
          )}
        </ul>
      </div>

      {/* Explore Profiles */}
      {/* <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-gray-900">Explore Profiles</h4>
          {Array.isArray(exploreProfiles) && exploreProfiles.length > maxItems && (
            <button
              type="button"
              onClick={onViewAllExplore}
              className="text-xs font-semibold text-primary-600 hover:text-primary-700"
            >
              View all
            </button>
          )}
        </div>

        <ul className="divide-y divide-gray-100">
          {(exploreProfiles?.slice(0, maxItems) ?? []).map((p, idx) =>
            renderItem(p, 'explore', idx)
          )}
          {(!exploreProfiles || exploreProfiles.length === 0) && (
            <li className="py-3">
              <p className="text-xs text-gray-500">No suggested profiles available.</p>
            </li>
          )}
        </ul>
      </div> */}
    </div>
  );
};

// export default ProfileListSection;
