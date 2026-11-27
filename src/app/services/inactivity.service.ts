import { Injectable, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import notify from 'devextreme/ui/notify';
import { confirm, custom } from 'devextreme/ui/dialog';
import { SystemServicesService } from '../features/system/system-services.service';

@Injectable({
  providedIn: 'root',
})
export class InactivityService {
  isUserLoggedIn: any;
  private timeoutId: any;
  inactivityTimeout: any;
  private apiInProgress = false;
  private logoutInProgress = false;

  constructor(
    private authservice: AuthService,
    private ngZone: NgZone,
    private router: Router,
    private systemservice: SystemServicesService,
  ) {}

  // Called by interceptor
  setApiInProgress(status: boolean) {
    this.apiInProgress = status;

    if (status) {
      this.resetTimer();
    }
  }

  startTheInactiveService() {
    if (!sessionStorage.getItem('AuthToken')) {
      this.setUserLoggedIn(false);
      return;
    }

    this.get_securityPolicy_List();
  }

  // Fetch session timeout duration
  get_securityPolicy_List() {
    const userid = sessionStorage.getItem('UserID');
    this.systemservice
      .get_securityPolicy_List(userid)
      .subscribe({
        next: (response: any) => {
          if (response && response.data && response.data.length > 0) {
            const presentSecurityData = response.data[0];
            this.inactivityTimeout = presentSecurityData.SessionTimeoutMinutes * 60000;
          } else {
            this.inactivityTimeout = 60 * 60000; // default 60 minutes
          }
          this.setUserLoggedIn(true);
          this.startWatching();
          this.setupEvents();
        },
        error: (err: any) => {
          this.inactivityTimeout = 60 * 60000; // default 60 minutes
          this.setUserLoggedIn(true);
          this.startWatching();
          this.setupEvents();
        }
      });
  }

  // Set login state explicitly. This replaces the old toggle behavior so a
  // stale timer cannot turn a newly authenticated session back into a timeout.
  setUserLoggedIn(isLoggedIn: boolean) {
    this.isUserLoggedIn = isLoggedIn;

    if (!isLoggedIn && this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }

  // Backward-compatible entry point used by older login/MFA components.
  setUserlogginValue() {
    this.setUserLoggedIn(true);
  }

  startWatching() {
    if (!this.inactivityTimeout) {
      this.inactivityTimeout = 60 * 60000; // fallback just in case
    }
    this.resetTimer();
  }

  // Auto logout
  logout() {
    const token = sessionStorage.getItem('AuthToken');

    if (!token || this.logoutInProgress) {
      return;
    }

    this.logoutInProgress = true;
    this.setUserLoggedIn(false);

    // Call logout API only once
    this.authservice.logOut().subscribe({
      next: () => this.finishTimeoutLogout(),
      error: () => this.finishTimeoutLogout(),
    });
  }

  private finishTimeoutLogout() {
      // Clear storage immediately so refresh logs out
      localStorage.removeItem('sidemenuItems');
      localStorage.clear();
      sessionStorage.clear();

      // Show popup AFTER clearing
      const dialog = custom({
        title: 'Session Timeout',
        message: 'Your session has timed out. Please log in to continue.',
        buttons: [
          {
            text: 'OK',
            onClick: () => {
              // No second logout API call needed
              window.location.href = '/#/auth/login';
            },
          },
        ],
      });

      dialog.show();
      this.logoutInProgress = false;
  }

  // Reset inactivity timer
  resetTimer() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }

    if (!this.isUserLoggedIn || !sessionStorage.getItem('AuthToken')) {
      this.timeoutId = null;
      return;
    }

    this.timeoutId = setTimeout(() => {
      if (this.isUserLoggedIn && sessionStorage.getItem('AuthToken') && !this.apiInProgress) {
        this.ngZone.run(() => this.logout());
      } else {
        this.resetTimer();
      }
    }, this.inactivityTimeout);
  }

  // User activity events
  setupEvents() {
    const events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];
    events.forEach((event) => {
      window.addEventListener(event, () => this.resetTimer());
    });
  }
}
