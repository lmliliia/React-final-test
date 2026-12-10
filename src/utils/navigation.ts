import type { Location } from 'react-router-dom';
import type { MovieLocationState } from '../models';

export const createFromState = (location: Location): MovieLocationState => ({
    from: `${location.pathname}${location.search}`,
});