# Traductor Backend (Express + OpenAI)

Este backend recibe código fuente, genera un prompt para OpenAI y regresa el código traducido.

### ▶️ Para correr localmente

```bash
npm install
cp .env.example .env
# Coloca tu API key de OpenAI en el archivo .env
npm start
```

La API quedará expuesta en `http://localhost:5001/translate`.

### ☁️ Para desplegar en Render.com

1. Ve a [https://render.com](https://render.com) y crea una cuenta
2. Selecciona "New → Web Service"
3. Sube este proyecto manualmente como ZIP (o con Git si lo deseas)
4. Agrega una variable de entorno:
   - `OPENAI_API_KEY`: tu clave secreta de OpenAI
5. Define el start command: `node server.js`
6. Render te dará una URL pública como:
   ```
   https://tu-api-traductor.onrender.com
   ```

### 📡 Endpoint de prueba

Puedes hacer un `POST` a:

```
/translate
```

Con este body:

```json
{
  "sourceCode": "SELECT * FROM tabla;",
  "fromLang": "Hive",
  "toLang": "PySpark"
}
```
