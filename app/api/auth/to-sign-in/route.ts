export const dynamic = "force-dynamic";

// Location tương đối để trình duyệt ở lại đúng tên miền khi app chạy sau proxy của kat-solutions.net.
// Middleware của Next chỉ cho phép Location tuyệt đối nên phải đi vòng qua route này.
export function GET() {
  return new Response(null, {
    status: 307,
    headers: { Location: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/admin/sign-in` },
  });
}
