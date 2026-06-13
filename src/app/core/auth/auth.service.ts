import { Injectable, inject } from '@angular/core';
import { 
  Auth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  updateProfile,
  user,
  signInWithPopup,
  GoogleAuthProvider
} from '@angular/fire/auth';
import { from, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Inject the Angular Fire Auth instance
  private auth = inject(Auth);

  // Observable holding the current user session state (emits null if logged out)
  currentUser$ = user(this.auth);

  /**
   * Registers a new user with Email and Password, then sets their display name
   */
  signUp(email: string, password: string, fullName: string): Observable<void> {
    const promise = createUserWithEmailAndPassword(this.auth, email, password)
      .then((userCredential) => {
        // Immediately attach their Name to their profile metadata
        return updateProfile(userCredential.user, { displayName: fullName });
      });
    return from(promise);
  }

  /**
   * Logs an existing user into Yori using traditional credentials
   */
  logIn(email: string, password: string): Observable<any> {
    return from(signInWithEmailAndPassword(this.auth, email, password));
  }

  /**
   * Authenticats or logs in a user utilizing native Google OAuth Popups
   */
  signInWithGoogle(): Observable<any> {
    const provider = new GoogleAuthProvider();
    // Custom parameters can be attached here if needed (e.g., prompt select_account)
    provider.setCustomParameters({ prompt: 'select_account' });
    
    return from(signInWithPopup(this.auth, provider));
  }

  /**
   * Destroys the current user cloud session
   */
  logOut(): Observable<void> {
    return from(signOut(this.auth));
  }
}