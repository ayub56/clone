
import React from 'react';
import { User } from '../types';

interface UserSwitcherProps {
  users: User[];
  currentUser: User;
  setCurrentUser: (user: User) => void;
}

const UserSwitcher: React.FC<UserSwitcherProps> = ({ users, currentUser, setCurrentUser }) => {
  return (
    <div className="p-2 bg-[#00a884] text-white">
      <div className="flex items-center space-x-2">
        <span className="font-semibold">Chatting as:</span>
        <div className="flex space-x-1">
          {users.map((user) => (
            <button
              key={user.id}
              onClick={() => setCurrentUser(user)}
              className={`px-3 py-1 text-sm rounded-full transition-colors ${
                currentUser.id === user.id
                  ? 'bg-white text-[#00a884] font-bold'
                  : 'bg-white/20 hover:bg-white/40'
              }`}
            >
              {user.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserSwitcher;
