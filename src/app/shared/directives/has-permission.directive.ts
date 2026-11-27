import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { PermissionAction } from '../../core/models';
import { AuthorizationService } from '../../core/permissions/authorization.service';

@Directive({ selector: '[appHasPermission]' })
export class HasPermissionDirective {
  private rendered = false;
  private path = '';
  private action: PermissionAction = 'view';

  @Input() set appHasPermission(path: string) { this.path = path; this.update(); }
  @Input() set appHasPermissionAction(action: PermissionAction) { this.action = action || 'view'; this.update(); }

  constructor(private readonly template: TemplateRef<unknown>, private readonly view: ViewContainerRef, private readonly authorization: AuthorizationService) {}

  private update(): void {
    const allowed = !!this.path && this.authorization.can(this.path, this.action);
    if (allowed && !this.rendered) { this.view.createEmbeddedView(this.template); this.rendered = true; }
    if (!allowed && this.rendered) { this.view.clear(); this.rendered = false; }
  }
}
