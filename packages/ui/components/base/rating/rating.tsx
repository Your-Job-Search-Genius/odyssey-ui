"use client";

import { type ReactNode, type Ref, useState } from "react";
import {
    FieldError as AriaFieldError,
    Radio as AriaRadio,
    RadioGroup as AriaRadioGroup,
    type RadioGroupProps as AriaRadioGroupProps,
} from "react-aria-components";
import { HintText } from "@/components/base/input/hint-text";
import { Label } from "@/components/base/input/label";
import { Star01 } from "@/components/foundations/icons";
import { cx, sortCx } from "@/utils/cx";

// Each star's hit area is at least 24px (WCAG 2.5.8); the row's negative margin lines the first star up with the label.
const styles = sortCx({
    sm: { row: "-mx-0.5", star: "p-0.5", icon: "size-5" },
    md: { row: "-mx-1", star: "p-1", icon: "size-6" },
    lg: { row: "-mx-1.5", star: "p-1.5", icon: "size-8" },
});

export interface RatingProps extends Omit<
    AriaRadioGroupProps,
    "value" | "defaultValue" | "onChange" | "children" | "className" | "orientation" | "isReadOnly"
> {
    /** Selected rating (controlled). `null` or `0` means not rated yet. */
    value?: number | null;
    /** Initial rating (uncontrolled). */
    defaultValue?: number;
    /** Called with the chosen rating, from 1 to `stars`. */
    onChange?: (value: number) => void;
    /**
     * Number of stars.
     * @default 5
     */
    stars?: number;
    /**
     * Star size: 20, 24 or 32px (hit area 24, 32 or 44px).
     * @default "md"
     */
    size?: "sm" | "md" | "lg";
    /** Visible label. Without one, pass `aria-label` or `aria-labelledby`. */
    label?: ReactNode;
    /** Helper text below the stars; shown as the error message while invalid. */
    hint?: ReactNode;
    /** Screen-reader name of each star. Pass it to translate, or to add meaning ("1 star, poor"). Defaults to "1 star", "2 stars"... */
    getStarLabel?: (value: number) => string;
    className?: string;
    ref?: Ref<HTMLDivElement>;
}

const toGroupValue = (value: number | null | undefined) => (value === undefined ? undefined : value ? String(value) : null);

/** Star rating input. To only display a rating, use `RatingStars`. */
export const Rating = ({
    value,
    defaultValue,
    onChange,
    stars = 5,
    size = "md",
    label,
    hint,
    getStarLabel = (star) => (star === 1 ? "1 star" : `${star} stars`),
    className,
    ...props
}: RatingProps) => {
    const [hovered, setHovered] = useState(0);

    return (
        <AriaRadioGroup
            {...props}
            orientation="horizontal"
            value={toGroupValue(value)}
            defaultValue={toGroupValue(defaultValue)}
            onChange={(next) => onChange?.(Number(next))}
            className={cx("group flex w-max max-w-full flex-col gap-1.5", className)}
        >
            {({ state, isInvalid, isRequired }) => (
                <>
                    {label && (
                        <Label isRequired={isRequired} isInvalid={isInvalid}>
                            {label}
                        </Label>
                    )}

                    <div className={cx("flex flex-wrap", styles[size].row)}>
                        {Array.from({ length: stars }, (_, index) => index + 1).map((star) => (
                            <AriaRadio
                                key={star}
                                value={String(star)}
                                aria-label={getStarLabel(star)}
                                onHoverStart={() => setHovered(star)}
                                onHoverEnd={() => setHovered(0)}
                                className={({ isDisabled, isFocusVisible }) =>
                                    cx(
                                        "cursor-pointer rounded-md outline-focus-ring",
                                        styles[size].star,
                                        isDisabled && "cursor-not-allowed opacity-50",
                                        isFocusVisible && "outline-2",
                                    )
                                }
                            >
                                <Star01
                                    className={cx(
                                        "transition duration-100 ease-linear",
                                        styles[size].icon,
                                        // Outlines keep 3:1 against the surface; the fill, not just the color, marks chosen stars.
                                        star <= (hovered || Number(state.selectedValue))
                                            ? "fill-utility-yellow-400 text-utility-yellow-700"
                                            : isInvalid
                                              ? "text-fg-error-primary"
                                              : "text-fg-quaternary",
                                    )}
                                />
                            </AriaRadio>
                        ))}
                    </div>

                    {hint ? <HintText isInvalid={isInvalid}>{hint}</HintText> : <AriaFieldError className="text-sm text-error-primary" />}
                </>
            )}
        </AriaRadioGroup>
    );
};

Rating.displayName = "Rating";
