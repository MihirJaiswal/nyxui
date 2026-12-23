"use client";

import { useState } from "react";
import {
  ThermalReceipt,
  type ThermalReceiptProps,
} from "@/registry/ui/thermal-receipt";

const LINES: ThermalReceiptProps["lines"] = [
  { label: "2 Flat white", value: "8.40" },
  { label: "1 Cardamom bun", value: "4.20" },
  { label: "1 Rye loaf", value: "6.50" },
  "rule",
  { label: "Subtotal", value: "19.10" },
  { label: "Tax", value: "1.53" },
  { label: "TOTAL", value: "$20.63", strong: true },
];

export function ThermalReceiptDemo() {
  const [order, setOrder] = useState(118);

  return (
    <div className="flex min-h-160 w-full items-start justify-center overflow-hidden px-4 py-12">
      <ThermalReceipt
        key={order}
        title="Early Bird"
        subtitle={"14 Mill Lane\n22 Dec, 07:42"}
        lines={LINES}
        footer="See you tomorrow"
        code={`EB-00${order}`}
        onTear={() => window.setTimeout(() => setOrder((n) => n + 1), 1100)}
      />
    </div>
  );
}
