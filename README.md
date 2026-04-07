Microservicio de Backup 🩺📦
Este microservicio es un componente esencial de la infraestructura de CliniCore, diseñado para garantizar la integridad y disponibilidad de los datos. Se encarga de realizar respaldos automatizados y manuales de la base de datos PostgreSQL, procesarlos y almacenarlos de forma segura en la nube.

🚀 Descripción
El servicio realiza las siguientes tareas de forma automática:

Extracción: Genera un volcado de datos (Dump) de la base de datos PostgreSQL utilizando pg_dump.

Compresión: Empaqueta el archivo SQL en un formato .zip de alta compresión para optimizar el almacenamiento.

Resguardo Cloud: Sube el archivo resultante a un bucket de AWS S3.

Limpieza: Elimina los archivos temporales locales para mantener el contenedor ligero.

🛠️ Tecnologías
Framework: NestJS (TypeScript).

Base de Datos: PostgreSQL 16 (Alpine).

Contenerización: Docker & Docker Compose.

Virtualización: WSL2 (Windows Subsystem for Linux).

Cloud Storage: AWS SDK para JavaScript (S3 Client).

Utilidades: Archiver (Compresión ZIP) y Child Process para ejecución de comandos nativos.

📋 Requisitos Previos
Docker Desktop instalado y configurado con el motor de WSL2.

Cuenta de AWS con credenciales de usuario IAM y permisos de escritura en S3.

Archivo de variables de entorno configurado.