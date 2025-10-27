import { server } from '../bff/server.jsx';
import {LOGOUT} from "./action-type.tsx";

export const logout = () => {
	server.logout();
	return {
		type: LOGOUT,
	};
};
