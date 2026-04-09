import { useAppSelector, useAppDispatch } from "./useRedux";
import { setCredentials, clearCredentials } from "@/store/authSlice";
import type { AuthUser } from "@/types";

export function useAuth() {
  const dispatch = useAppDispatch();
  const { token, user, isAuthenticated } = useAppSelector(
    (state) => state.auth,
  );

  const login = (tokenValue: string, userValue: AuthUser) => {
    dispatch(setCredentials({ token: tokenValue, user: userValue }));
  };

  const logout = () => {
    dispatch(clearCredentials());
  };

  return { token, user, isAuthenticated, login, logout };
}
