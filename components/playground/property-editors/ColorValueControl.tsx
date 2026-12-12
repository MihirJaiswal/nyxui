"use client";

import { ColorField } from "@/components/tools/shared";
import { hexToRgbString } from "@/lib/colors";
import type { ComponentProp } from "@/types/playground";
import { getColorPickerValue } from "@/lib/playground-color-utils";

interface ColorValueControlProps {
  label: string;
  value: string;
  onValueChange: (nextValue: string) => void;
  colorFormat?: ComponentProp["colorFormat"];
}

/**
 * A playground colour prop on the shared ColorField. "rgb-triplet" props
 * store bare "r, g, b" strings; they are shown and picked as hex, then
 * written back as a triplet.
 */
export function ColorValueControl({
  label,
  value,
  onValueChange,
  colorFormat = "css",
}: ColorValueControlProps): React.ReactElement {
  if (colorFormat === "rgb-triplet") {
    return (
      <ColorField
        label={label}
        value={getColorPickerValue(value)}
        onChange={(css) =>
          onValueChange(hexToRgbString(getColorPickerValue(css)))
        }
      />
    );
  }
  return (
    <ColorField label={label} value={value} alpha onChange={onValueChange} />
  );
}
