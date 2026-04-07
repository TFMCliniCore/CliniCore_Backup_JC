import { NestFactory } from '@nestjs/core';
import { BackupModule } from './backup.module';

async function bootstrap() {
  process.loadEnvFile();
  const app = await NestFactory.create(BackupModule);
  const port = Number(process.env.PORT ?? 3000);
  await app.listen(port);
  console.log(`Aplicación ejecutándose en: http://localhost:${port}`);
}
bootstrap();
