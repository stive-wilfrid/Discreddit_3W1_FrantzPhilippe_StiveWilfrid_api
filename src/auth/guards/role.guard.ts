import {
    CanActivate,
    ExecutionContext,
    mixin,
    Type
} from '@nestjs/common';

import { Role } from '../../utilisateurs/entities/role.enum.js';

export const RoleGuard = (role: Role): Type<CanActivate> => {

    class RoleGuardMixin implements CanActivate {

        canActivate(context: ExecutionContext): boolean {

            const request = context.switchToHttp().getRequest();

            const user = request.user;

            return user?.role === role;
        }
    }

    return mixin(RoleGuardMixin);
};
