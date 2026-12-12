export function getLocalMedia(url) {
  if (!url) return "";

  // If it's already a local path, return as is
  if (url.startsWith("/") || !url.startsWith("http")) {
    return url;
  }

  // Parse filename from URL
  try {
    const urlObj = new URL(url.replace(/&amp;/g, "&"));
    const pathname = urlObj.pathname;
    const filename = pathname.substring(pathname.lastIndexOf("/") + 1);

    if (urlObj.hostname.includes("dribbble.com")) {
      return `/external/dribbble_${filename}`;
    } else if (urlObj.hostname.includes("pinterest") || urlObj.hostname.includes("i.pinimg.com")) {
      return `/external/pinterest_${filename}`;
    }
  } catch (e) {
    console.error("Error parsing URL in getLocalMedia:", url, e);
  }

  return url;
}
