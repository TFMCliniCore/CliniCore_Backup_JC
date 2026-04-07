import { Injectable, Logger } from '@nestjs/common';
import { exec } from 'child_process'; // Para ejecutar comandos de Linux
import { promisify } from 'util';
import * as fs from 'fs';
import * as path from 'path';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import archiver = require('archiver');


const execPromise = promisify(exec);

@Injectable()
export class BackupService {
  private readonly logger = new Logger(BackupService.name);

  async createBackup() {
    const timestamp = Date.now();
    const sqlFileName = `dump-${timestamp}.sql`;
    const zipFileName = `backup-clinicore-${timestamp}.zip`;
    const sqlPath = path.join(__dirname, sqlFileName);
    const zipPath = path.join(__dirname, zipFileName);

    try {
      this.logger.log('Generando dump de la base de datos...');

      // Comando pg_dump usando las variables de tu .env
      // PGPASSWORD permite pasar la clave sin que pida confirmación manual
      const dumpCommand = `PGPASSWORD="${process.env.DB_PASSWORD}" pg_dump -h ${process.env.DB_HOST} -U ${process.env.DB_USER} -d ${process.env.DB_NAME} -f ${sqlPath}`;

      await execPromise(dumpCommand);
      this.logger.log('SQL Dump generado exitosamente.');

      // 2. Comprimir el SQL en un ZIP
      await this.zipFile(sqlPath, zipPath);
      this.logger.log(`Archivo comprimido creado: ${zipFileName}`);

      // 3. Subir a S3 (Aquí llamarías a tu función de subida que hicimos ayer)
      // await this.uploadToS3(zipPath, zipFileName);

      // 4. Limpieza: Borrar el SQL original y el ZIP local después de subir
      if (fs.existsSync(sqlPath)) fs.unlinkSync(sqlPath);
      // fs.unlinkSync(zipPath); 

      return { success: true, file: zipFileName };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      this.logger.error('Error en el proceso de backup:', errorMessage);
      throw error;
    }
  }

  private zipFile(sourcePath: string, outPath: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const output = fs.createWriteStream(outPath);
      const archive = archiver('zip', { zlib: { level: 9 } });

      output.on('close', () => resolve());
      archive.on('error', (err) => reject(err));

      archive.pipe(output);
      archive.file(sourcePath, { name: path.basename(sourcePath) });
      archive.finalize();
    });
  }
}