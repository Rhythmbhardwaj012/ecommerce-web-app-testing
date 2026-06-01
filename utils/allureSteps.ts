import { allure } from 'allure-playwright';

export async function step<T>(name: string, body: () => Promise<T>): Promise<T> {
  return await allure.step(name, body);
}
