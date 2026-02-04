/**
 * Punto de entrada del servidor.
 * Carga variables de entorno y levanta la app en el puerto configurado.
 * El puerto viene de process.env.PORT (Ansible/EC2 lo inyectará).
 */

import "dotenv/config";
import { createApp } from "./app";

const PORT = process.env.PORT ?? 3000;
const app = createApp();

app.listen(PORT, () => {
  console.log(`OMS MVP Backend escuchando en http://localhost:${PORT}`);
});
