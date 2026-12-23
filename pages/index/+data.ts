import { getContentPage } from "~/content/server";

export async function data() {
  return await getContentPage("/");
}
