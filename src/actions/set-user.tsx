import {SET_USER} from './action-type.tsx';

export const setUser = (user:object) => ({
	type: SET_USER,
	payload: user,
});
