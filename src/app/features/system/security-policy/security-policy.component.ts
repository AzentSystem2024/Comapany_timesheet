import { Component, OnInit } from '@angular/core';
import notify from 'devextreme/ui/notify';
import { SystemServicesService } from '../../../services/system-services.service';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService } from 'src/app/services';
import { securityPolicyData } from 'src/app/core/http/api-response';
@Component({
  selector: 'app-security-policy',
  templateUrl: './security-policy.component.html',
  styleUrls: ['./security-policy.component.scss'],
  providers: [DataService],
})
export class SecurityPolicyComponent implements OnInit {
  validationRequired: boolean = false;
  readOnlyValue: boolean = true;

  minPasswordLength: any | null = null;
  conditionRequiredValue: boolean = false;

  isNumberChecked: boolean = false;
  isUppercaseChecked: boolean = false;
  isLowercaseChecked: boolean = false;
  isSpecialCharactersChecked: boolean = false;

  LoginAttempts: any | null = null;
  resetDuration: any | null = null;
  failedLoginDuration: any | null = null;

  changePasswordOnLogin: boolean = false;
  passwordExpiryDaysCount: any | null = null;
  passwordRepeatCycle: any | null = null;
  sessionTimeOut: any | null = null;

  unautherizedMessage: any = '';
  disableUserOn: any | null = null;
  presentSecurityData: any;
  tooltipData: any;
  conditionEnableValue: boolean = true;

  minAllowedLength: number = 8;
  userId: any;
  currentPathName: any;
  initialized: boolean = false;

  MFAvalidationRequired: boolean = false;
  isGoogleAuthenticator: boolean = false;
  isMicrosoftAuthenticator: boolean = false;
  isCustomAuthenticator: boolean = false;

  // Custom sub-options
  customSMS: boolean = false;
  customEmail: boolean = false;
  customWhatsapp: boolean = false;
  customSingleToken: boolean = true;

  tokenOptions = [
    { label: 'Single Token', value: true },
    { label: 'Multiple Token', value: false },
  ];

  // MFA Applies To
  appliesToLogin: boolean = false;
  appliesToPasswordChange: boolean = false;

  isLoading: boolean = false;
  menuPrevilage: any;

  constructor(
    private systemService: SystemServicesService,
    private router: Router,
    private dataService: DataService,
    private dataservice: DataService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.userId = sessionStorage.getItem('UserID');
    this.get_Present_Security_Policy();

    this.route.url.subscribe((segments) => {
      const fullUrl = segments.map((s) => s.path).join('/');
      console.log(fullUrl);
      this.menuPrevilage = this.dataservice.getMenuPrevilages(fullUrl);
    });
  }

  onPasswordLengthChange(e: any) {
    if (e.value < this.minAllowedLength) {
      this.minPasswordLength = this.minAllowedLength;
    } else {
      this.minPasswordLength = e.value;
    }
  }

  get_Present_Security_Policy() {
    // this.isLoading = true;
    this.systemService
      .get_securityPolicy_List(this.userId)
      .subscribe((response: any) => {
        if (response?.success) {
          this.presentSecurityData = securityPolicyData(response.data);

          if (this.presentSecurityData) {
            this.validationRequired = this.presentSecurityData.passwordValidationRequired;
            this.readOnlyValue = !this.validationRequired;
            this.minPasswordLength = this.presentSecurityData.minimumLength;
            this.isNumberChecked = this.presentSecurityData.numbers;
            this.isUppercaseChecked = this.presentSecurityData.uppercaseCharacters;
            this.isLowercaseChecked = this.presentSecurityData.lowercaseCharacters;
            this.isSpecialCharactersChecked = this.presentSecurityData.specialCharacters;
            this.sessionTimeOut = this.presentSecurityData.sessionTimeoutMinutes;
            this.LoginAttempts = this.presentSecurityData.accountLockAttempt;
            this.resetDuration = this.presentSecurityData.accountLockDuration;
            this.failedLoginDuration = this.presentSecurityData.accountLockFailedLogin;
            this.changePasswordOnLogin = this.presentSecurityData.userMustChangePasswordOnLogin;
            this.passwordExpiryDaysCount = this.presentSecurityData.passwordAge;
            this.passwordRepeatCycle = this.presentSecurityData.passwordRepeatCycle;
            this.unautherizedMessage = this.presentSecurityData.unauthorizedBannerMessage;
            this.disableUserOn = this.presentSecurityData.disableUserOnInactiveDays;
            this.MFAvalidationRequired = this.presentSecurityData.EnableMFA;
            this.isGoogleAuthenticator = this.presentSecurityData.MFAGoogle;
            this.isMicrosoftAuthenticator = this.presentSecurityData.MFAMicrosoft;
            this.isCustomAuthenticator = this.presentSecurityData.MFACustom;

            this.customSMS = this.presentSecurityData.MFASMS;
            this.customEmail = this.presentSecurityData.MFAEmail;
            this.customWhatsapp = this.presentSecurityData.MFAWhatsapp;
            this.customSingleToken = this.presentSecurityData.MFASingleToken;
            this.appliesToLogin = this.presentSecurityData.MFAOnLogin;
            this.appliesToPasswordChange = this.presentSecurityData.MFAOnPasswordChange;
          }

          this.isLoading = false;
        }
      }, (err: any) => {
        this.isLoading = false;
        notify(err?.error?.detail || err?.error?.title || 'Failed to load security policy.', 'error', 3000);
      });
  }

  onClickSave() {
    const formData = {
      accountLockAttempt: this.LoginAttempts,
      accountLockDuration: this.resetDuration,
      accountLockFailedLogin: this.failedLoginDuration,
      disableUserOnInactiveDays: this.disableUserOn,
      EnableMFA: this.MFAvalidationRequired,
      lowercaseCharacters: this.isLowercaseChecked,
      MFACustom: this.isCustomAuthenticator,
      MFAEmail: this.customEmail,
      MFAGoogle: this.isGoogleAuthenticator,
      MFAMicrosoft: this.isMicrosoftAuthenticator,
      MFAOnLogin: this.appliesToLogin,
      MFAOnPasswordChange: this.appliesToPasswordChange,
      MFASMS: this.customSMS,
      MFASingleToken: this.customSingleToken,
      MFAWhatsapp: this.customWhatsapp,
      minimumLength: this.minPasswordLength,
      numbers: this.isNumberChecked,
      passwordAge: this.passwordExpiryDaysCount,
      passwordRepeatCycle: this.passwordRepeatCycle,
      passwordValidationRequired: this.validationRequired,
      sessionTimeoutMinutes: this.sessionTimeOut,
      specialCharacters: this.isSpecialCharactersChecked,
      unauthorizedBannerMessage: this.unautherizedMessage,
      uppercaseCharacters: this.isUppercaseChecked,
      id: this.presentSecurityData?.id ?? 0,
      userMustChangePasswordOnLogin: this.changePasswordOnLogin,
    };

    this.isLoading = true;
    this.systemService
      .save_security_Policy_Data(formData)
      .subscribe((response: any) => {
        if (response?.success) {
          notify(
            {
              message: `Security Policy saved Successfully`,
              position: { at: 'top right', my: 'top right' },
            },
            'success'
          );
          this.get_Present_Security_Policy();
        } else {
          notify(
            {
              message: `Your Data Not Saved`,
              position: { at: 'top right', my: 'top right' },
            },
            'error'
          );
          this.isLoading = false;
        }
      }, (err: any) => {
        this.isLoading = false;
        notify(err?.error?.detail || err?.error?.title || 'Failed to save security policy.', 'error', 3000);
      });
  }

  onClickCancel() {
    // Password policy
    this.validationRequired = false;
    this.minPasswordLength = null;
    this.isNumberChecked = false;
    this.isUppercaseChecked = false;
    this.isLowercaseChecked = false;
    this.isSpecialCharactersChecked = false;

    // Account lock settings
    this.LoginAttempts = null;
    this.resetDuration = null;
    this.failedLoginDuration = null;

    // Change password on login
    this.changePasswordOnLogin = false;

    // Session timeout
    this.sessionTimeOut = null;

    // Password expiry
    this.passwordExpiryDaysCount = null;
    this.passwordRepeatCycle = null;
    // Unauthorized message
    this.unautherizedMessage = '';
    // Inactive user disable
    this.disableUserOn = null;
    // MFA options
    this.MFAvalidationRequired = false;
    this.isGoogleAuthenticator = false;
    this.isMicrosoftAuthenticator = false;
    this.isCustomAuthenticator = false;
    this.appliesToLogin = false;
    this.appliesToPasswordChange = false;
    this.customSMS = false;
    this.customEmail = false;
    this.customWhatsapp = false;
    this.customSingleToken = false;
  }

  onMfaToggle(newValue: boolean): void {
    if (newValue) {
      if (!this.isGoogleAuthenticator && !this.isMicrosoftAuthenticator && !this.isCustomAuthenticator) {
        // Use setTimeout to ensure model updates without Angular ExpressionChangedAfterItHasBeenCheckedError
        setTimeout(() => {
          this.isGoogleAuthenticator = true;
        });
      }
    }
  }

  //========== Make Google, Microsoft, and Custom mutually exclusive ========
  onCheckboxChanged(authType: string, isChecked: any): void {
    if (!isChecked) {
      // If MFA is required, ensure at least one method remains checked
      if (this.MFAvalidationRequired) {
        if (!this.isGoogleAuthenticator && !this.isMicrosoftAuthenticator && !this.isCustomAuthenticator) {
          setTimeout(() => {
            if (authType === 'google') this.isGoogleAuthenticator = true;
            if (authType === 'microsoft') this.isMicrosoftAuthenticator = true;
            if (authType === 'custom') this.isCustomAuthenticator = true;
          });
        }
      }
      return;
    }

    setTimeout(() => {
      if (authType === 'google') {
        this.isMicrosoftAuthenticator = false;
        this.isCustomAuthenticator = false;
      } else if (authType === 'microsoft') {
        this.isGoogleAuthenticator = false;
        this.isCustomAuthenticator = false;
      } else if (authType === 'custom') {
        this.isGoogleAuthenticator = false;
        this.isMicrosoftAuthenticator = false;
      }
    });

    if (authType !== 'custom') {
      setTimeout(() => {
        this.customSMS = false;
        this.customEmail = false;
        this.customWhatsapp = false;
        this.customSingleToken = true;
      });
    }
  }
  //========== Change validation enable or not ====================
  onValidationEnableChange(newValue: boolean): void {
    this.validationRequired = newValue;
    this.readOnlyValue = !newValue;
  }

  format_minutes(value: number): string {
    return `${value} minutes`;
  }
}
