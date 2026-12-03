import { of } from 'rxjs';
import { securityPolicyData } from '../../../core/http/api-response';
import { SecurityPolicyComponent } from './security-policy.component';

describe('security policy response binding', () => {
  it('binds the first policy from the collection response', () => {
    const policy = { id: 1, passwordValidationRequired: true, minimumLength: 8,
      numbers: true, uppercaseCharacters: false, specialCharacters: true,
      sessionTimeoutMinutes: 30, EnableMFA: false, MFAMicrosoft: true };
    const service = { get_securityPolicy_List: () => of({ success: true, data: [policy] }) };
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
});
