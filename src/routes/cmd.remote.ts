import { command } from "$app/server";
import z from "zod";

export const foo = command(z.string(), (_) => {
  console.log('Command invoked!');
});
