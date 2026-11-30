import fs from "fs";
import path from "path";
import { profiles } from "@/data/seed";

const FILE = path.join(process.cwd(), "data", "db.json");

export function readDb() {
  if (!fs.existsSync(FILE)) {
    const fresh = { swipes: {}, matches: [] }; // swipes: {profileId: "like"|"pass"}
    fs.writeFileSync(FILE, JSON.stringify(fresh));
  }
  return JSON.parse(fs.readFileSync(FILE, "utf8"));
}
export const writeDb = (db) => fs.writeFileSync(FILE, JSON.stringify(db));

// strips private fields before anything leaves the server
export const publicProfile = ({ likedMe, ...rest }) => rest;
export { profiles };
