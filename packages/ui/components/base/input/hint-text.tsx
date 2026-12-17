"use client";

import { type ReactNode, type Ref, useContext } from "react";
import type { TextProps as AriaTextProps } from "react-aria-components";
import { Text as AriaText, TextContext as AriaTextContext } from "react-aria-components";
import { cx } from "@/utils/cx";

interface HintTextProps extends AriaTextProps {
    /** Indicates that the hint text is an error message. */
    isInvalid?: boolean;
    ref?: Ref<HTMLElement>;
    size?: "sm" | "md";
    children: ReactNode;
}

export const HintText = ({ isInvalid, className, size = "md", ...props }: HintTextProps) => {
    const context = useContext(AriaTextContext);
    const slots = context && "slots" in context ? context.slots : undefined;
    const slot = isInvalid ? "errorMessage" : "description";

    return (
        <AriaText
            {...props}
            // React Aria throws on a slot the nearest context doesn't list, e.g. "errorMessage" directly in a Dialog.
            // `null` opts out of the context; Text supports it, but its `slot` type doesn't include it.
            slot={(!slots || slots[slot] ? slot : null) as string | undefined}
            className={cx(
                "text-sm text-tertiary",

                // Size
                size === "sm" && "text-xs",
                "in-data-[input-size=sm]:text-xs",

                // Invalid state
                isInvalid && "text-error-primary",
                "group-invalid:text-error-primary",

                className,
            )}
        />
    );
};

HintText.displayName = "HintText";
