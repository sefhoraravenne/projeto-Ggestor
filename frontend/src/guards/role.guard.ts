
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  // FIX: Add explicit type for injected Router.
  const router: Router = inject(Router);
  const notificationService = inject(NotificationService);
  const expectedRoles: string[] = route.data['roles'];

  const currentUser = authService.currentUser();
  
  if (!currentUser || !expectedRoles.includes(currentUser.cargo)) {
    notificationService.error('Acesso Negado', 'Você não tem permissão para acessar esta página.');
    router.navigate(['/login']);
    return false;
  }
  
  return true;
};
