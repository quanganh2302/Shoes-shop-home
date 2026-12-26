"use client";

import { useEffect, useState } from "react";

/**
 * Gọi `next` đều đặn. Tự dừng khi rê chuột/focus vào khối, khi người dùng bấm tạm dừng,
 * khi tab bị ẩn và khi máy bật "giảm chuyển động".
 */
export const useAutoAdvance = (next: () => void, ms: number) => {
  const [held, setHeld] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (held || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => !document.hidden && next(), ms);
    return () => clearInterval(timer);
  }, [held, paused, next, ms]);

  return {
    paused,
    togglePaused: () => setPaused((p) => !p),
    holdProps: {
      // Chạm trên điện thoại cũng phát pointerenter nhưng không có lúc "rời chuột"
      onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setHeld(true),
      onPointerLeave: () => setHeld(false),
      onFocus: (e: React.FocusEvent) => (e.target as HTMLElement).matches(":focus-visible") && setHeld(true),
      onBlur: () => setHeld(false),
    },
  };
};
