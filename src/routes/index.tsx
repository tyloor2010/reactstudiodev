import { createFileRoute } from "@tanstack/react-router";
// @ts-expect-error probe
import { n, items } from "virtual:t";
export const Route = createFileRoute("/")({ loader: async () => (await items.a()).default, component: I });
function I() { return <div>probe {n} {Route.useLoaderData().v}</div>; }
