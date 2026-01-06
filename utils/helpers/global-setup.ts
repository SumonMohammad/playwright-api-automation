import fs from "fs";
import path from "path";
import { request } from "@playwright/test";

async function globalSetup() {
  const api = await request.newContext();

  const response = await api.post("/auth", {
    data: {
      username: "admin",
      password: "password123",
    },
  });

  const body = await response.json();
  const token = body.token;

  // save as simple JSON
  fs.writeFileSync(
    path.join(__dirname, "../../session.json"),
    JSON.stringify({ token }, null, 2)
  );
}

export default globalSetup;
