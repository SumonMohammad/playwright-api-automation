import fs from 'fs';

export function getToken() {
  const data = fs.readFileSync('session.json', 'utf-8');
  const session = JSON.parse(data);
  return session.token;
}