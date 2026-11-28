import { server } from "~/server/container.js";
import { notFound } from "~/server/import.js";
import { KitchenSinkScreen } from "./kitchen-sink.screen.js";

// The one surface that renders every theme against every primitive, so an unreadable
// pairing is looked at directly rather than found in production. `(dev)` groups files
// and contributes nothing to the URL, so without this the page is public in production.
export default async function Page() {
  if ((await server()).env.isProduction) notFound();
  return <KitchenSinkScreen />;
}
