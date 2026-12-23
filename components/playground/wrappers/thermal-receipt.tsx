"use client";

/**
 * Playground wrapper for `ThermalReceipt`.
 *
 * Once torn off, a receipt is gone, which would leave the preview empty.
 * This prints a fresh one.
 */

import { useState } from "react";
import {
  ThermalReceipt,
  type ThermalReceiptProps,
} from "@/registry/ui/thermal-receipt";

export default function ThermalReceiptPlayground(
  props: ThermalReceiptProps,
): React.ReactElement {
  const [copy, setCopy] = useState(0);

  return (
    <ThermalReceipt
      key={copy}
      {...props}
      onTear={() => window.setTimeout(() => setCopy((n) => n + 1), 1100)}
    />
  );
}
