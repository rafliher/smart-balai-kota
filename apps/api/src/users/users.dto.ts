import { IsArray, IsBoolean, IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString() nama!: string;
  @IsEmail() email!: string;
  @IsString() @MinLength(6) password!: string;
  @IsOptional() @IsString() jabatan?: string;
  @IsOptional() @IsString() instansi?: string;
  @IsArray() roleIds!: string[];
}

export class UpdateUserDto {
  @IsOptional() @IsString() nama?: string;
  @IsOptional() @IsString() @MinLength(6) password?: string;
  @IsOptional() @IsString() jabatan?: string;
  @IsOptional() @IsString() instansi?: string;
  @IsOptional() @IsBoolean() isActive?: boolean;
  @IsOptional() @IsArray() roleIds?: string[];
}
