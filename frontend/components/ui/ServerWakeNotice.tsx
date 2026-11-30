"use client";
import { useSyncExternalStore } from "react";
import { hasSlowRequests, subscribeSlowRequests } from "@/lib/api-client";
import n from "./server-wake.module.css";

// Hiện khi có request chờ lâu (thường do database vừa khởi động lại sau thời gian nghỉ).
export function ServerWakeNotice() {
  const slow = useSyncExternalStore(subscribeSlowRequests, hasSlowRequests, () => false);
  return <div className={n.region} role="status" aria-live="polite">
    {slow && <div className={n.notice}>
      <span className={n.spinner} aria-hidden="true" />
      <span><strong>Máy chủ đang khởi động…</strong> Sau một thời gian không ai dùng, lần tải đầu có thể mất tới 1 phút. Dữ liệu của bạn vẫn an toàn.</span>
    </div>}
  </div>;
}
