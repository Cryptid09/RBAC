import { app } from './app';
import { seedRoles } from './data/roles.seed';
import { seedUsers } from './data/users.seed';

const PORT = process.env.PORT || 4000;

function bootstrap() {
  seedRoles();
  seedUsers();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

bootstrap();
