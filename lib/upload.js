export async function upload(file) {
  if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) throw new Error("Use an image under 2 MB");
  const data = new FormData();
  data.append("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`, { method: "POST", body: data });
  if (!res.ok) throw new Error("Image upload failed");
  return (await res.json()).data.url;
}