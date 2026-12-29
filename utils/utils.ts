import { DateFormat } from '@constants/common';
import { formatInTimeZone } from 'date-fns-tz';

export class Utils {

  /* TEXT */

  static jsonStringify = (obj: object, spacing = 2): string => JSON.stringify(obj, null, spacing);

  /* DATE */

  static formatDate = (
    date: Date | string,
    dateFormat = DateFormat.yyyyMMdd_HHmmss,
    timezone = 'Etc/UTC'
  ) => formatInTimeZone(date, timezone, dateFormat);

  static getCurrentDateTime = () => this.formatDate(new Date());

  static async pause(seconds = 1) {
    return new Promise((resolve) => setTimeout(resolve, seconds * 1000));
  }

  /* COLLECTIONS */

  static getRandomProperty = <T extends object>(obj: T): Partial<T> => {
    const key = this.getRandomMember(Object.keys(obj)) as keyof T;

    return {
      [key]: obj[key],
    } as Partial<T>;
  };
  
  static getRandomMember = <T>(arr: T[]): T => {
    return arr[Math.floor(Math.random() * arr.length)];
  };
}
