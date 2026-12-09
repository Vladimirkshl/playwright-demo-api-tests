import fs from 'fs';
import path from 'path';

export class FileSystemUtils {
  static resolvePath(filePath: string): string {
    return path.resolve(process.cwd(), filePath);
  }
  
  static doesPathExist(path: string): boolean {
    return fs.existsSync(path);
  }

  static writeFile(filePath: string, content: string): void {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, content);
  }

  static readFile(filePath: string, encoding: BufferEncoding | null = 'utf-8'): string | Buffer {
    return fs.readFileSync(
      this.resolvePath(filePath),
      encoding === null ? undefined : { encoding }
    );
  }
}
