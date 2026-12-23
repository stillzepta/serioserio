import "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "serio-nav": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      >;
    }
  }
}

export {};
