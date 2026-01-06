import { Controller, Get, Query } from '@nestjs/common';

@Controller('profiles')
export class ProfilesController {
  // Controller methods would go here
  // @Get()
  // getProfiles() {
  //   return 'List of profiles';
  // }

  @Get()
  findAll(@Query('age') age: number) {
    return `Profiles with age: ${age}`;
  }
}
