import { redirect } from "next/navigation";

/** The Tehachapi city page folded into /areas; the old URL stays alive for bookmarks and search. */
export default function TehachapiPage() {
  redirect("/areas");
}
