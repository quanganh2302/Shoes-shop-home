/** Câu báo lỗi để hiện cho khách; lỗi mạng của trình duyệt là tiếng Anh nên đổi sang tiếng Việt. */
export const errorMessage = (error: unknown) =>
  error instanceof Error && !(error instanceof TypeError) && !(error instanceof SyntaxError)
    ? error.message
    : "Không kết nối được máy chủ, vui lòng thử lại";
