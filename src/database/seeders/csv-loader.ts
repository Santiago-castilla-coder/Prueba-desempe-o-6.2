import * as fs from 'fs';
import * as path from 'path';
import csv from 'csv-parser';

export function loadCSV(fileName: string): Promise<any[]> {
  const filePath = path.resolve(process.cwd(), 'src', 'database', 'csv', fileName);

  return new Promise((resolve, reject) => {
    const results: any[] = [];

    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', () => resolve(results))
      .on('error', (err) => reject(err));
  });
}
