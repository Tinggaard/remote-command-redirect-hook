import { redirect, type Handle } from "@sveltejs/kit";

export const handle: Handle = async ({ event, resolve }) => {
  // some logic here that redirects if the users auth token is about to expire or the like
  // could happen when a remote request is invoked - hardcoded for the purpose of the demo
  if (event.isRemoteRequest)
    redirect(307, '/auth')

  return await resolve(event);
};
