import { db } from "@elements/app";
import { Role } from "./format";

export interface Member {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export function members(): Member[] {
  return db.query<Member>`select id, name, email, role from users order by role, lower(name)`.all();
}
