"use client";

import { useEffect, useState } from "react";

export default function Component() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(false);
  }, [loading]);

  if (loading) {
    return (
      <div className="preloader" id="preloader">
        <div className="content flex items-center justify-center text-white flex-row">
          <div className="spinner mr-1 !h-6 !w-6" /> đang tải...
        </div>
      </div>
    );
  }

  return null;
}
