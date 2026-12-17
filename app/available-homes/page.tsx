import { redirect } from "next/navigation";

/** The availability board lives on the reserving home's plan page now. */
export default function AvailableHomesPage() {
  redirect("/floor-plans/sunset-retreat#reserve");
}
