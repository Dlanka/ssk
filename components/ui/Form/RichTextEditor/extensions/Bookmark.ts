import { Mark, mergeAttributes } from "@tiptap/core";

export const Bookmark = Mark.create({
  name: "bookmark",

  addOptions() {
    return {
      HTMLAttributes: {},
    };
  },

  addAttributes() {
    return {
      id: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-bookmark-id"),
        renderHTML: (attributes) =>
          attributes.id ? { "data-bookmark-id": attributes.id } : {},
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'span[data-bookmark-id]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "span",
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, {
        "data-bookmark": "",
        class: "rounded bg-amber-100/80 text-amber-900 px-0.5",
      }),
      0,
    ];
  },

  addCommands() {
    return {
      setBookmark:
        (attributes) =>
        ({ commands }) =>
          commands.setMark(this.name, attributes),
      toggleBookmark:
        (attributes) =>
        ({ commands }) =>
          commands.toggleMark(this.name, attributes),
    };
  },
});
