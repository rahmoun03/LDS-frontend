// http://127.0.0.1:4444

export const getMediaPath = (url) => {
  const index = url?.indexOf("/media/");
  if (index !== -1) {
    return `${window.location.origin}/${url?.substring(index + 1)}`;
  }
  return null; // if "/media/" not found
};
