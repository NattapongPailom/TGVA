/* The site's card, re-used. A page that sets its own openGraph, as this one
   does for its title and description, no longer inherits the root image, and
   a shared link would otherwise unfurl with no picture. */
export { default, alt, size, contentType } from "../opengraph-image";
