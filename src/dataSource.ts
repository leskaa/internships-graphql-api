import { DataSource } from 'typeorm';
import Internship from './entity/Internship';
import UnverifiedInternship from './entity/UnverifiedInternship';
import User from './entity/User';

const mongoUrl = process.env.MONGODB_URI;
if (!mongoUrl && process.env.NODE_ENV === 'production') {
  throw new Error('MONGODB_URI must be set in production');
}

export default new DataSource({
  type: 'mongodb',
  url:
    mongoUrl || 'mongodb://local:developer@localhost:27017/internship-development?authSource=admin',
  synchronize: true,
  logging: false,
  entities: [Internship, UnverifiedInternship, User],
});
