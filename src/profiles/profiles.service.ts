import { Injectable } from '@nestjs/common';

@Injectable()
export class ProfilesService {
  private profiles = [
    { id: 1, name: 'Alice', age: 30, bio: 'Loves hiking and outdoor adventures.'},
    { id: 2, name: 'Bob', age: 25, bio: 'Avid reader and coffee enthusiast.' },
  ];
}
