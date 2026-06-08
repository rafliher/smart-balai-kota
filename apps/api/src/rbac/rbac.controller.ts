import { Body, Controller, Get, Param, Put } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ArrayUnique, IsArray, IsString } from 'class-validator';
import { RbacService } from './rbac.service';
import { Roles } from '../common/decorators/roles.decorator';

class SetPermissionsDto {
  @IsArray() @ArrayUnique() @IsString({ each: true }) permissionIds!: string[];
}

@ApiBearerAuth()
@ApiTags('rbac')
@Controller('rbac')
export class RbacController {
  constructor(private readonly rbac: RbacService) {}

  @Get('roles')
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA')
  listRoles() {
    return this.rbac.listRoles();
  }

  @Get('permissions')
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA')
  listPermissions() {
    return this.rbac.listPermissions();
  }

  @Put('roles/:id/permissions')
  @Roles('SUPER_ADMIN')
  setPermissions(@Param('id') id: string, @Body() dto: SetPermissionsDto) {
    return this.rbac.setRolePermissions(id, dto.permissionIds);
  }
}
