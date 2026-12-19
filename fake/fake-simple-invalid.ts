import { Utils } from '@utils/utils';

const INVALID_DATA = [
  [],
  ['test'],
  true,
  null,
  123,
  1.2,
  {},
  { value: 'test' },
];

export class FakeSimpleInvalid {
  static data = () => Utils.getRandomMember(INVALID_DATA);
}
