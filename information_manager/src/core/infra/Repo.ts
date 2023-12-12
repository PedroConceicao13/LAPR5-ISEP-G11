
export interface Repo<T> {
  exists (t: string): Promise<boolean>;
  save (t: T): Promise<T>;
}
