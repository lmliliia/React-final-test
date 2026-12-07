import { useUser } from '../context/UserContext';

// За завданням — просто захардкоджене маленьке коло та ім'я (береться з UserContext).
export default function UserInfo() {
  const { user } = useUser();

  return (
    <div className="user-info">
      <span className="user-info__avatar" aria-hidden="true">
        {user.initials}
      </span>
      <span className="user-info__name">{user.name}</span>
    </div>
  );
}
