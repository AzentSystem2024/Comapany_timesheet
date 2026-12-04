import { NEVER, of } from 'rxjs';
import { securityPolicyData } from '../../../core/http/api-response';
import { SecurityPolicyComponent } from './security-policy.component';

describe('security policy response binding', () => {
  it('binds a security policy from the standard item response', () => {
    const policy = { id: 1, passwordValidationRequired: true, minimumLength: 8,
      numbers: true, uppercaseCharacters: false, specialCharacters: true,
      sessionTimeoutMinutes: 30, EnableMFA: false, MFAMicrosoft: true };
    const service = { get_securityPolicy_List: () => of({ success: true, data: policy }) };
    const component = new SecurityPolicyComponent(service as any, {} as any, {} as any, {} as any, {} as any);
    component.get_Present_Security_Policy();
    expect(component.presentSecurityData).toEqual(policy);
    expect(component.validationRequired).toBeTrue();
    expect(component.minPasswordLength).toBe(8);
    expect(component.isUppercaseChecked).toBeFalse();
    expect(component.isSpecialCharactersChecked).toBeTrue();
    expect(component.sessionTimeOut).toBe(30);
    expect(component.isMicrosoftAuthenticator).toBeTrue();
  });

  it('accepts a single policy and treats an empty collection as absent', () => {
    const policy = { id: 1 };
    expect(securityPolicyData(policy)).toBe(policy);
    expect(securityPolicyData([])).toBeUndefined();
  });

  it('sends camel-case MFA settings while keeping legacy response names', () => {
    const service = { save_security_Policy_Data: jasmine.createSpy().and.returnValue(NEVER) };
    const component = new SecurityPolicyComponent(service as any, {} as any, {} as any, {} as any, {} as any);
    component.MFAvalidationRequired = true;
    component.isGoogleAuthenticator = true;
    component.appliesToLogin = true;
    component.onClickSave();
    const request = service.save_security_Policy_Data.calls.mostRecent().args[0];
    expect(request.enableMfa).toBeTrue();
    expect(request.mfaGoogle).toBeTrue();
    expect(request.mfaOnLogin).toBeTrue();
    expect(request.EnableMFA).toBeUndefined();
    expect(request.MFAGoogle).toBeUndefined();
  });
});
