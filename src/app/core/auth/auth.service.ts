// Compatibility facade: the existing AuthService remains the single owner of login,
// MFA, recovery and logout API behavior until feature migration.
export { AuthService, AuthGuardService } from '../../services/auth.service';
