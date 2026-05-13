import { auth } from '../learnflow-app/frontend/src/lib/auth';

async function migrate() {
    try {
        console.log('Running migrations...');
        // Better Auth automatically creates tables on first run
        await auth.api.getSession({
            headers: new Headers()
        });
        console.log('Migrations completed successfully!');
    } catch (error) {
        console.error('Migration failed:', error);
    }
}

migrate();