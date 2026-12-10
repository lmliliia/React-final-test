import { CURRENT_USER } from '../constants';

export default function UserInfo() {
    return (
        <div className="user-info">
      <span className="user-info__avatar" aria-hidden="true">
        {CURRENT_USER.initials}
      </span>
            <span className="user-info__name">{CURRENT_USER.name}</span>
        </div>
    );
}
