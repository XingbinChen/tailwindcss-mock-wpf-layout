export function useTailwindExplanation() {
  const dictionary = {
    flex: "Enables Flexbox layout. Children become flex items.",
    "flex-col": "Arranges items vertically (Column). Main axis is vertical.",
    "flex-row": "Arranges items horizontally (Row). Main axis is horizontal.",
    "flex-wrap": "Allows items to wrap onto multiple lines if needed.",
    "h-full": "Sets height to 100% of the parent.",
    "w-full": "Sets width to 100% of the parent.",
    border: "Adds a 1px border.",
    "border-gray-300": "Sets border color to gray-300.",
    "p-4": "Sets padding to 1rem (16px) on all sides.",
    "bg-gray-50": "Sets background color to gray-50.",
    "justify-start": "Aligns items to the start of the main axis.",
    "justify-center": "Aligns items to the center of the main axis.",
    "justify-end": "Aligns items to the end of the main axis.",
    "justify-between": "Distributes items evenly along the main axis.",
    "items-start": "Aligns items to the start of the cross axis.",
    "items-center": "Aligns items to the center of the cross axis.",
    "items-end": "Aligns items to the end of the cross axis.",
    "items-stretch": "Stretches items to fill the cross axis.",
    "content-start":
      "Packs rows/columns to the start of the container (multi-line).",
    grid: "Enables CSS Grid layout.",
    "overflow-hidden": "Clips content that overflows the container.",
    "overflow-auto": "Adds scrollbars if content overflows.",
    "flex-1":
      "Allow the item to grow and shrink to fill available space (flex-grow: 1).",
    "bg-white": "Sets background color to white.",
    "shadow-sm": "Adds a small shadow.",
    "rounded-lg": "Adds large rounded corners.",
    "col-span-2": "Item spans 2 columns.",
    "col-span-3": "Item spans 3 columns.",
    "row-span-2": "Item spans 2 rows.",
  };

  function explain(className) {
    if (!className) return "";

    if (dictionary[className]) {
      return dictionary[className];
    }

    if (className.startsWith("gap-")) {
      return `Sets a gap of ${
        className.split("-")[1] * 0.25
      }rem between items.`;
    }
    if (className.startsWith("grid-cols-")) {
      return `Defines ${className.split("-")[2]} equal-width columns.`;
    }
    if (className.startsWith("grid-rows-")) {
      return `Defines ${className.split("-")[2]} equal-height rows.`;
    }
    if (className.startsWith("bg-")) {
      return `Sets background color to ${className.replace("bg-", "")}.`;
    }
    if (className.startsWith("text-")) {
      return `Sets text color or size.`;
    }
    if (className.startsWith("border-")) {
      return `Sets border color or width.`;
    }
    if (
      className.startsWith("w-") ||
      className.startsWith("min-w-") ||
      className.startsWith("max-w-")
    ) {
      return `Sets width constraint.`;
    }
    if (
      className.startsWith("h-") ||
      className.startsWith("min-h-") ||
      className.startsWith("max-h-")
    ) {
      return `Sets height constraint.`;
    }

    return "Utility class.";
  }

  return {
    explain,
  };
}
