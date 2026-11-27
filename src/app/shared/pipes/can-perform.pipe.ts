import { Pipe, PipeTransform } from '@angular/core';
import { PermissionAction } from '../../core/models';
import { AuthorizationService } from '../../core/permissions/authorization.service';

@Pipe({ name: 'canPerform', pure: false })
export class CanPerformPipe implements PipeTransform {
  constructor(private readonly authorization: AuthorizationService) {}
  transform(path: string, action: PermissionAction = 'view'): boolean { return this.authorization.can(path, action); }
}
