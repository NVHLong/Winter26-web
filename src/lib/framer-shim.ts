/* Lightweight Framer API shim for standalone Vite/React production builds */

export const RenderTarget = {
  canvas: "CANVAS",
  preview: "PREVIEW",
  export: "EXPORT",
  thumbnail: "THUMBNAIL",
  current: () => "PREVIEW",
} as const

export const ControlType = {
  String: "string",
  Number: "number",
  Boolean: "boolean",
  Color: "color",
  Enum: "enum",
  Image: "image",
  File: "file",
  Array: "array",
  Object: "object",
  EventHandler: "eventhandler",
  ComponentInstance: "componentinstance",
  Transition: "transition",
  Font: "font",
} as const

export function addPropertyControls(_component: unknown, _controls: Record<string, unknown>) {
  // No-op in standalone React production runtime
}
