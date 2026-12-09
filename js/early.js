// Loaded in <head> before the page draws, so the mobile menu starts closed
// instead of flashing open. Kept as a file (not inline) so the site's
// Content-Security-Policy can block all inline scripts.
document.documentElement.className = document.documentElement.className.replace("no-js", "js");
