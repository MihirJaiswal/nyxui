"use client";

import {
  ColorField,
  ControlSelect,
  ControlSlider,
  ControlSwitch,
  Field,
  Segmented,
  TextArea,
  TextField,
} from "@/components/tools/shared";
import type { ComponentProp, ComponentPropValue } from "@/types/playground";
import CodeEditor from "./CodeEditor";
import { ColorValueControl } from "./ColorValueControl";
import { JsonObjectEditor } from "./JsonObjectEditor";
import {
  isColorArrayValue,
  isColorMapValue,
} from "@/lib/playground-color-utils";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/messages";

interface PropInputProps {
  property: string;
  prop: ComponentProp;
  value: ComponentPropValue;
  onChange: (property: string, value: ComponentPropValue) => void;
}

/** Up to this many short options render as a segmented control. */
const SEGMENTED_MAX = 3;
const SEGMENTED_LABEL_MAX = 9;

/**
 * One playground prop, drawn with the same control kit as /tools so both
 * share a look: one-row sliders, borderless h-8 fields, colour popovers.
 */
export function PropInput({
  property,
  prop,
  value,
  onChange,
}: PropInputProps): React.ReactElement {
  const t = useT().docs.playground;
  const set = (next: ComponentPropValue): void => onChange(property, next);
  const enterPlaceholder = (): string =>
    prop.placeholder ||
    format(t.enterValue, { label: prop.label.toLowerCase() });

  switch (prop.type) {
    case "number": {
      const num = Number(value) || 0;
      if (prop.min !== undefined && prop.max !== undefined) {
        return (
          <ControlSlider
            label={prop.label}
            value={num}
            min={prop.min}
            max={prop.max}
            step={prop.step || 1}
            onChange={set}
          />
        );
      }
      return (
        <Field label={prop.label} inline>
          <TextField
            type="number"
            mono
            value={String(num)}
            step={prop.step || 1}
            aria-label={prop.label}
            onChange={(v) => {
              const next = Number(v);
              if (Number.isFinite(next)) set(next);
            }}
            className="w-24 text-right"
          />
        </Field>
      );
    }

    case "boolean":
      return (
        <ControlSwitch
          label={prop.label}
          checked={Boolean(value)}
          onChange={set}
        />
      );

    case "select": {
      const options = (prop.options ?? []).map((o) => ({
        value: String(o),
        label: String(o),
      }));
      const pick = (v: string): void => {
        const hit = prop.options?.find((o) => String(o) === v);
        if (hit !== undefined) set(hit);
      };
      const current =
        value === undefined || value === null ? "" : String(value);
      const segmented =
        options.length > 1 &&
        options.length <= SEGMENTED_MAX &&
        options.every((o) => o.label.length <= SEGMENTED_LABEL_MAX);
      return (
        <Field label={prop.label}>
          {segmented ? (
            <Segmented
              label={prop.label}
              options={options}
              value={current}
              onChange={pick}
            />
          ) : (
            <ControlSelect
              label={prop.label}
              options={options}
              value={current}
              onChange={pick}
            />
          )}
        </Field>
      );
    }

    case "color":
      return (
        <ColorValueControl
          label={prop.label}
          value={String(value || "#000000")}
          onValueChange={set}
          colorFormat={prop.colorFormat}
        />
      );

    case "textarea": {
      const text = String(value || "");
      if (property === "children" || property === "code") {
        return (
          <Field label={prop.label}>
            <CodeEditor
              value={text}
              onChange={set}
              language="tsx"
              placeholder={enterPlaceholder()}
              className="w-full"
              maxHeight={300}
            />
          </Field>
        );
      }
      return (
        <Field label={prop.label}>
          <TextArea
            value={text}
            onChange={set}
            rows={4}
            aria-label={prop.label}
            placeholder={enterPlaceholder()}
          />
        </Field>
      );
    }

    case "object": {
      const objectValue = value && typeof value === "object" ? value : {};
      if (isColorArrayValue(objectValue)) {
        return (
          <Field label={prop.label}>
            {objectValue.map((colorValue, index) => (
              <ColorField
                key={index}
                label={format(t.colorN, { n: index + 1 })}
                value={colorValue}
                alpha
                onChange={(next) => {
                  const nextColors = [...objectValue];
                  nextColors[index] = next;
                  set(nextColors);
                }}
              />
            ))}
          </Field>
        );
      }
      if (isColorMapValue(objectValue)) {
        return (
          <Field label={prop.label}>
            {Object.entries(objectValue).map(([key, colorValue]) => (
              <ColorField
                key={key}
                label={key}
                value={colorValue}
                alpha
                onChange={(next) => set({ ...objectValue, [key]: next })}
              />
            ))}
          </Field>
        );
      }
      return (
        <Field label={prop.label}>
          <JsonObjectEditor
            value={objectValue as ComponentPropValue}
            onChange={set}
          />
        </Field>
      );
    }

    case "classnames":
    case "string":
    default:
      return (
        <Field label={prop.label}>
          <TextField
            value={String(value || "")}
            onChange={set}
            aria-label={prop.label}
            mono={prop.type === "classnames"}
            placeholder={
              prop.placeholder ||
              (prop.type === "classnames"
                ? t.classNamesPlaceholder
                : prop.label)
            }
          />
        </Field>
      );
  }
}
