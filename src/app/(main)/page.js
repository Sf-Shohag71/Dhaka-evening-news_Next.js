import { redirect } from "next/navigation";

const default_category = "0";

export default async function Home() {
  redirect(`/category/${default_category}`);
}
