import { tv, VariantProps } from "@/utils/tv";

export const thingsToDo = tv({
  slots: {
    container: "bg-white rounded-xl p-4 md:p-6 lg:p-8 shadow-sm w-full",
    header: "text-xl md:text-2xl font-bold text-primary-950 mb-6",
    taskList: "space-y-6 overflow-y-auto max-h-[450px]",
    dateGroup: "space-y-4",
    dateLabel: "text-xs text-neutral-variant-500 font-normal mb-",

    // Item
    taskItem:
      "flex flex-col md:flex-row gap-4 md:items-center md:justify-between",
    taskContent: "",
    taskTitle: "text-sm font-bold text-primary-950",
    taskDescription:
      "text-sm text-neutral-variant-700 font-normal leading-relaxed",
    taskTime: "text-sm font-bold text-primary-950",
  },
});

export type ThingsToDoVariants = VariantProps<typeof thingsToDo>;
