import { auth } from '../../../firebase';
import { onAuthStateChanged } from "firebase/auth";
import { store } from "../../store/store";
import { setUser, clearUser } from "../../../app/store/slices/authSlice";

export function initAuthListener() {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      store.dispatch(setUser(user));
    } else {
      store.dispatch(clearUser());
    }
  });
}