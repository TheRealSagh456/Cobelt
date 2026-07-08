import 'dotenv/config';
import App from './app.js';
import { env } from './libs/env.js';

const app = App();

app.listen({ port: env.PORT }, (err) => {
  if (err) {
    app.log.error(err);
    process.exit(1);
  }

  console.log('Server rodando!');
});
