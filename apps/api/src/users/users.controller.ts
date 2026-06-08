import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto, UpdateUserDto } from './users.dto';
import { Roles } from '../common/decorators/roles.decorator';

@ApiBearerAuth()
@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get()
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA')
  list() {
    return this.users.list();
  }

  @Get(':id')
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA')
  get(@Param('id') id: string) {
    return this.users.get(id);
  }

  @Post()
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA')
  create(@Body() dto: CreateUserDto) {
    return this.users.create(dto);
  }

  @Patch(':id')
  @Roles('SUPER_ADMIN', 'ADMIN_SETDA')
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.users.update(id, dto);
  }

  @Delete(':id')
  @Roles('SUPER_ADMIN')
  remove(@Param('id') id: string) {
    return this.users.remove(id);
  }
}
