/** State, який передається через <Link state={...}> на сторінку фільму (state forward). */
export interface MovieLocationState {
  /** Адреса списку (з пошуком/сторінкою/жанром), з якого користувач прийшов */
  from: string;
}
