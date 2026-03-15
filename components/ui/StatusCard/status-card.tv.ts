import { tv, VariantProps } from "@/utils/tv";

export const statusCard = tv({
  slots: {
    root: "flex items-center gap-4 py-5 px-4 rounded-xl transition-smooth",
    icon: "w-14",
    text: "",
  },
  variants: {
    variant: {
      assigned: {
        root: "bg-info-100",
        icon: "text-info-600",
        text: "text-info-700",
      },
      enrolled: {
        root: "bg-purple-100",
        icon: "text-purple-600",
        text: "text-purple-700",
      },
      "in-progress": {
        root: "bg-orange-100",
        icon: "text-orange-700",
        text: "text-orange-800",
      },
      completed: {
        root: "bg-success-100",
        icon: "text-success-600",
        text: "text-success-700",
      },
    },
  },
  defaultVariants: {
    variant: "assigned",
  },
});

export type StatusCardVariants = VariantProps<typeof statusCard>;
