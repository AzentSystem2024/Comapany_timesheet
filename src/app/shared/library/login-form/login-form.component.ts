import { SystemServicesService } from '../../../services/system-services.service';
import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DxButtonTypes } from 'devextreme-angular/ui/button';
import notify from 'devextreme/ui/notify';
import {
  DataService,
  ThemeService,
} from 'src/app/services';
import { AuthService, IResponse } from 'src/app/core/auth/auth.service';
import { SharedServiceService } from 'src/app/services/shared-service.service';
import { confirm } from 'devextreme/ui/dialog';
import { InactivityService } from 'src/app/services/inactivity.service';
import { firstValueFrom } from 'rxjs';
import { MasterReportService } from 'src/app/features/master/master-report.service';
import { problemMessage, securityPolicyData } from 'src/app/core/http/api-response';

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.scss'],
})
export class LoginFormComponent implements OnInit {
  @Input() resetLink = '/auth/reset-password';
  @Input() createAccountLink = '/auth/create-account';

  defaultAuthData!: IResponse;

  btnStylingMode!: DxButtonTypes.ButtonStyle;

  passwordMode = 'password';

  loading = false;

  formData: any = {};

  isPasswordVisible: boolean = false;

  loginResponse: any;
  SingleToken: boolean = false;
  securityPolicyData: any = {
    Numbers: true,
    UppercaseCharacters: true,
    LowercaseCharacters: true,
    SpecialCharacters: true,
    MinimumLength: 8,
    PasswordValidationRequired: true
  };

  is2FAState: boolean = false;
  isSetup2FA: boolean = false;
  showOTPInputForSetup: boolean = false;
  qrCodeUrl: string = '';
  manualEntryKey: string = '';
  secretKey: string = '';
  tempToken: string = '';
  otpCode: string = '';
  otpDigits: string[] = ['', '', '', '', '', ''];
  mfaProvider: string = 'Google';

  isNewPasswordVisible = false;
  isConfirmPasswordVisible = false;

  isForcePasswordChangePopupVisible: boolean = false;
  forcePasswordData: any = {
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router,
    private themeService: ThemeService,
    private sharedService: SharedServiceService,
    private inactive: InactivityService,
    private SystemService: SystemServicesService,
    private dataService: DataService,
    private userservice: MasterReportService,
  ) {
    this.formData = {};
    this.themeService.isDark.subscribe((value: boolean) => {
      this.btnStylingMode = value ? 'outlined' : 'contained';
    });
  }

  togglePasswordVisibility = () => {
    this.isPasswordVisible = !this.isPasswordVisible;
  };

  toggleNewPasswordVisibility = () => {
    this.isNewPasswordVisible = !this.isNewPasswordVisible;
  };

  toggleConfirmPasswordVisibility = () => {
    this.isConfirmPasswordVisible = !this.isConfirmPasswordVisible;
  };


  onChangePasswordSubmit(e: Event) {
    e.preventDefault();
    if (!this.forcePasswordData.newPassword || !this.forcePasswordData.confirmPassword) {
      this.showNotify("Please fill in all password fields", "error");
      return;
    }
    if (this.forcePasswordData.newPassword !== this.forcePasswordData.confirmPassword) {
      this.showNotify("New Password and Confirm Password do not match", "error");
      return;
    }
    if (this.forcePasswordData.newPassword === this.forcePasswordData.oldPassword) {
      this.showNotify("New password cannot be the same as the current password.", "error");
      return;
    }

    if (!this.checkPasswordStrength()) {
      this.showNotify("New password does not meet the security requirements.", "error");
      return;
    }

    this.sharedService.triggerLoadComponent(true);
    const req = {
      userID: this.loginResponse.data?.user?.id,
      OldPassword: this.forcePasswordData.oldPassword,
      newPassword: this.forcePasswordData.newPassword,
      isTwoFactorEnabled: false
    };

    this.authService.changePasswordTemp(this.tempToken, req).subscribe({
      next: async (res: any) => {
        if (res.success) {
          this.showNotify("Password changed successfully", "success");
          this.isForcePasswordChangePopupVisible = false;
          await this.attemptLogin(this.formData.username, this.forcePasswordData.newPassword, false);
        } else {
          this.showNotify(res.message, "error");
          this.sharedService.triggerLoadComponent(false);
        }
      },
      error: (err: any) => {
        this.showNotify(problemMessage(err, 'Failed to change password'), 'error');
        this.sharedService.triggerLoadComponent(false);
      }
    });
  }

  changePasswordMode() {
    this.passwordMode = this.passwordMode === 'text' ? 'password' : 'text';
  }

  checkPasswordStrength(): boolean {
    const policy = this.securityPolicyData;
    if (!policy || !policy.PasswordValidationRequired) return true;

    return this.checkNumbers() &&
      this.checkUppercase() &&
      this.checkLowercase() &&
      this.checkSpecialCharacters() &&
      this.checkMinimumLength();
  }

  checkNumbers(): boolean {
    const policy = this.securityPolicyData;
    if (!policy || !policy.Numbers) return true;
    return /\d/.test(this.forcePasswordData.newPassword || '');
  }

  checkUppercase(): boolean {
    const policy = this.securityPolicyData;
    if (!policy || !policy.UppercaseCharacters) return true;
    return /[A-Z]/.test(this.forcePasswordData.newPassword || '');
  }

  checkLowercase(): boolean {
    const policy = this.securityPolicyData;
    if (!policy || !policy.LowercaseCharacters) return true;
    return /[a-z]/.test(this.forcePasswordData.newPassword || '');
  }

  checkSpecialCharacters(): boolean {
    const policy = this.securityPolicyData;
    if (!policy || !policy.SpecialCharacters) return true;
    return /[!@#$%^&*(),.?":{}|<>]/.test(this.forcePasswordData.newPassword || '');
  }

  checkMinimumLength(): boolean {
    const policy = this.securityPolicyData;
    if (!policy || !policy.MinimumLength) return true;
    return (this.forcePasswordData.newPassword || '').length >= policy.MinimumLength;
  }

  onForcePasswordPopupClose() {
    this.isForcePasswordChangePopupVisible = false;
  }

  async onSubmit(e: Event) {
    e.preventDefault();

    const { username, password } = this.formData;
    this.sharedService.triggerLoadComponent(true);

    try {
      const testRes: any = await firstValueFrom(
        this.authService.testConnection(),
      );

      if (testRes.status !== 200 || testRes.body?.success !== true) {
        this.showNotify('Server Error. Please try again later.', 'error');
        this.sharedService.triggerLoadComponent(false);
        return;
      }

      const version = this.dataService.get_version();
      const initResponse: any = await firstValueFrom(
        this.authService.initializeProject(version),
      );
      // Older deployments return { flag: 1 } for this endpoint, while newer
      // deployments use the standard { success: true } envelope.
      const initialized = initResponse?.success === true ||
        (initResponse?.success == null && (initResponse?.flag === 1 || initResponse?.flag === '1'));
      if (!initialized) {
        this.showNotify(initResponse?.message || 'Unable to initialize application.', 'error');
        this.sharedService.triggerLoadComponent(false);
        return;
      }

      await this.attemptLogin(username, password, false);
    } catch (err: any) {
      this.showNotify(
        'Server is not reachable. Please contact administrator.',
        'error',
      );
      this.sharedService.triggerLoadComponent(false);
    }
  }

  private async attemptLogin(
    username: string,
    password: string,
    forcelogin: boolean,
  ) {
    try {
      this.sharedService.triggerLoadComponent(true);
      const response: any = await firstValueFrom(
        this.authService.logIn(username, password, forcelogin),
      );
      this.loginResponse = response;

      const auth = response.data;
      if (!response.success || !auth) {
        this.showNotify(response.message || 'Unable to sign in.', 'error');
        this.sharedService.triggerLoadComponent(false);
      } else if (auth.requiresPasswordChange) {
        this.tempToken = auth.challengeToken || '';
        this.isForcePasswordChangePopupVisible = true;
        this.forcePasswordData.oldPassword = password;
        this.forcePasswordData.newPassword = '';
        this.forcePasswordData.confirmPassword = '';
        this.sharedService.triggerLoadComponent(false);
      } else if (auth.isMfaSetupRequired) {
        this.is2FAState = true;
        this.isSetup2FA = true;
        this.showOTPInputForSetup = false;
        this.tempToken = auth.challengeToken || '';
        this.secretKey = '';
        this.sharedService.triggerLoadComponent(false);
        this.fetch2FASetupInfo();
      } else if (auth.requiresMfa) {
        this.is2FAState = true;
        this.isSetup2FA = false;
        this.showOTPInputForSetup = false;
        this.tempToken = auth.challengeToken || '';
        this.sharedService.triggerLoadComponent(false);
      } else if (auth.accessToken && auth.user) {
        this.storeSession(response);
        await this.verify_PostOfficeCredencial_Data();
      } else {
        this.showNotify(response.message || 'The server did not return a valid login session.', 'error');
        this.sharedService.triggerLoadComponent(false);
      }
    } catch (err: any) {
      this.showNotify(problemMessage(err, 'Unable to sign in. Please try again.'), 'error');
      this.sharedService.triggerLoadComponent(false);
    }
  }

  fetch2FASetupInfo() {
    this.sharedService.triggerLoadComponent(true);
    this.authService.get2FASetupInfo(this.tempToken).subscribe({
      next: (res: any) => {
        this.secretKey = res.data?.secret || this.secretKey;
        this.manualEntryKey = this.secretKey;
        this.sharedService.triggerLoadComponent(false);
      },
      error: (err: any) => {
        this.showNotify('Failed to fetch 2FA setup info', 'error');
        this.sharedService.triggerLoadComponent(false);
      }
    });
  }

  onGenerateNewQRClick() {
    const result = confirm(
      'Are you sure you need to generate a new key?',
      'Generate New QR'
    );
    result.then((dialogResult: boolean) => {
      if (dialogResult) {
        this.isSetup2FA = true;
        this.fetch2FASetupInfo();
      }
    });
  }

  onOtpInput(index: number, event: any) {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/[^0-9]/g, '');

    if (value.length > 1) {
      const chars = value.split('').slice(0, 6);
      for (let i = 0; i < chars.length; i++) {
        if (index + i < 6) {
          this.otpDigits[index + i] = chars[i];
          const nextInput = document.getElementById(`otp-${index + i}`) as HTMLInputElement;
          if (nextInput) nextInput.value = chars[i];
        }
      }
      this.otpCode = this.otpDigits.join('');
      const focusIndex = Math.min(index + chars.length, 5);
      const focusTarget = document.getElementById(`otp-${focusIndex}`);
      if (focusTarget) focusTarget.focus();
      return;
    }

    this.otpDigits[index] = value;
    input.value = value;
    this.otpCode = this.otpDigits.join('');

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  }

  onOtpKeyDown(index: number, event: KeyboardEvent) {
    if (event.key === 'Backspace' && !this.otpDigits[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  }



  onVerifyOTP(e: Event) {
    e.preventDefault();
    if (!this.otpCode || this.otpCode.length < 6) {
      this.showNotify('Please enter a valid 6-digit code', 'error');
      return;
    }

    this.sharedService.triggerLoadComponent(true);
    this.authService.verify2FA(this.tempToken, this.otpCode, this.secretKey).subscribe({
      next: async (res: any) => {
        if (res.success && res.data?.accessToken && res.data.user) {
          this.storeSession(res);
          this.verify_PostOfficeCredencial_Data();
        } else {
          this.showNotify(res.message || 'Invalid code', 'error');
          this.sharedService.triggerLoadComponent(false);
        }
      },
      error: (err: any) => {
        this.showNotify(problemMessage(err, 'Verification failed'), 'error');
        this.sharedService.triggerLoadComponent(false);
      }
    });
  }

  storeSession(response: any) {
    this.authService.storeSession(response);
  }
  verify_PostOfficeCredencial_Data() {
    this.inactive.setUserlogginValue();
    this.sharedService.triggerLoadComponent(false);

    const logData = JSON.parse(localStorage.getItem('logData') || '{}');
    const email = logData.emailID || logData.EmailID || logData.emailId || '';
    const empName = logData.employeeName || logData.EmployeeName || '';

    const isAdmin = logData.isAdmin === true || logData.isAdmin === 1;

    if (isAdmin) {
      this.router.navigateByUrl('/employee-master');
    } else {
      this.router.navigateByUrl('/timesheet');
    }
  }


  private showNotify(message: string, type: 'success' | 'error') {
    notify(
      {
        message,
        position: { at: 'top right', my: 'top right' },
        displayTime: 5000,
      },
      type,
    );
  }

  onCreateAccountClick = () => {
    this.router.navigate([this.createAccountLink]);
  };

  async ngOnInit(): Promise<void> {
    this.getSecurityPolicyData();
  }

  getSecurityPolicyData() {
    this.userservice.getUserSecurityPolicityData().subscribe({
      next: (res: any) => {
        const policy: any = securityPolicyData(res?.data);
        if (res?.success && policy) {
          this.securityPolicyData = { ...policy, Numbers: policy.numbers, UppercaseCharacters: policy.uppercaseCharacters, LowercaseCharacters: policy.lowercaseCharacters, SpecialCharacters: policy.specialCharacters, MinimumLength: policy.minimumLength, PasswordValidationRequired: policy.passwordValidationRequired };
        }
      },
      error: (err) => console.error('Failed to load security policy', err)
    });
  }

  onForgotPasswordClick(event: Event) {
    event.preventDefault();

    if (
      this.securityPolicyData?.EmailEnabled &&
      this.securityPolicyData?.IsEmailVerified &&
      this.securityPolicyData?.CanSendEmailOTP
    ) {
      this.router.navigate([this.resetLink]);
    } else {
      notify({
        message:
          'Password Reset is not allowed because Email service is disabled. Please contact your Administrator.',
        position: { at: 'top right', my: 'top right' },
        type: 'error',
      });
    }
  }
}
