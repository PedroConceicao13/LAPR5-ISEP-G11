export interface ISessionPersistence {
  userId: string;
  token: string;
  expiresAt: Date;
}
