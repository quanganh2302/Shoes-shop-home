// Gọi API từ trình duyệt, tự thêm basePath. Lỗi trả về là câu tiếng Việt để hiện cho khách.
export async function api<T>(path: string, body?: unknown, method = body === undefined ? "GET" : "POST"): Promise<T> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api${path}`, {
    method,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) throw new Error((await res.text()).slice(0, 200) || "Có lỗi xảy ra, vui lòng thử lại");
  return res.json();
}
