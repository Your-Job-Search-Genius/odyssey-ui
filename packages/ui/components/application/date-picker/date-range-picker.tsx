"use client";

import { useContext, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { endOfMonth, endOfWeek, getLocalTimeZone, startOfMonth, startOfWeek, today } from "@internationalized/date";
import { useControlledState } from "@react-stately/utils";
import { useDateFormatter } from "react-aria";
import type { DateRangePickerProps as AriaDateRangePickerProps, DateValue } from "react-aria-components";
import {
    DateRangePicker as AriaDateRangePicker,
    Dialog as AriaDialog,
    Group as AriaGroup,
    Popover as AriaPopover,
    DateRangePickerStateContext,
    useLocale,
} from "react-aria-components";
import { BottomSheet } from "@/components/application/bottom-sheet/bottom-sheet";
import { Button, type ButtonProps } from "@/components/base/buttons/button";
import { HintText } from "@/components/base/input/hint-text";
import { InputDateBase } from "@/components/base/input/input-date";
import { Calendar as CalendarIcon } from "@/components/foundations/icons";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import { cx } from "@/utils/cx";
import { RangeCalendar, RangePresetButton } from "./range-calendar";

// The popover is about 470px tall, so in a window shorter than this it can't fit above or below its trigger
// (e.g. 1920x1080 at 200% zoom is 960x470).
const SHORT_VIEWPORT = "(max-height: 36rem)";
const subscribeShortViewport = (onChange: () => void) => {
    const query = window.matchMedia(SHORT_VIEWPORT);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
};
const getShortViewport = () => window.matchMedia(SHORT_VIEWPORT).matches;

interface DateRangePickerProps extends AriaDateRangePickerProps<DateValue> {
    size?: ButtonProps["size"];
    /** The function to call when the apply button is clicked. Apply is disabled while the range is invalid, e.g. a typed date outside `minValue` / `maxValue`. */
    onApply?: () => void;
    /** The function to call when the cancel button is clicked. Cancel also restores the range the picker had when it opened. */
    onCancel?: () => void;
}

interface PickerActionsProps {
    close: () => void;
    onCancel: () => void;
    onApply?: () => void;
}

/** The typed start / end fields, the range's error message, and Cancel / Apply. Renders inside the picker, so it can read its state. */
const PickerActions = ({ close, onCancel, onApply }: PickerActionsProps) => {
    // A typed date isn't held to minValue / maxValue like the calendar's cells: React Aria takes it and only marks the
    // range invalid, so Apply used to apply it. Show why the range is invalid and keep Apply disabled until it's fixed
    // (ACMS-4794). Realtime validation, so this holds with validationBehavior="native" too.
    const validation = useContext(DateRangePickerStateContext)?.realtimeValidation;
    const isInvalid = validation?.isInvalid ?? false;
    const errorMessage = validation?.validationErrors.join(" ");

    return (
        <div className="flex flex-col gap-3">
            {errorMessage && (
                <HintText isInvalid role="alert">
                    {errorMessage}
                </HintText>
            )}
            <div className="flex justify-between gap-3">
                <div className="hidden items-center gap-2 md:flex">
                    <InputDateBase slot="start" size="sm" isInvalid={isInvalid} />
                    <div className="text-md text-quaternary">–</div>
                    <InputDateBase slot="end" size="sm" isInvalid={isInvalid} />
                </div>
                <div className="grid w-full grid-cols-2 gap-3 md:flex md:w-auto">
                    <Button
                        size="sm"
                        color="secondary"
                        onClick={() => {
                            onCancel();
                            close();
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        size="sm"
                        color="primary"
                        isDisabled={isInvalid}
                        onClick={() => {
                            onApply?.();
                            close();
                        }}
                    >
                        Apply
                    </Button>
                </div>
            </div>
        </div>
    );
};

export const DateRangePicker = ({ value: valueProp, defaultValue, onChange, onApply, onCancel, onOpenChange, size = "sm", ...props }: DateRangePickerProps) => {
    const { locale } = useLocale();
    const formatter = useDateFormatter({
        month: "short",
        day: "numeric",
        year: "numeric",
    });
    const [value, setValue] = useControlledState(valueProp, defaultValue || null, onChange);
    const [focusedValue, setFocusedValue] = useState<DateValue | null>(null);
    // Calendar clicks and presets commit immediately; remember the range at open so Cancel can undo them.
    const valueAtOpen = useRef(value);
    // Per component (not module load), so "today" and the presets are right after midnight and under SSR.
    const now = useMemo(() => today(getLocalTimeZone()), []);
    const highlightedDates = useMemo(() => [now], [now]);
    // Below md or in a short window, a popover squeezed between the trigger and the window edge cuts the calendar
    // off. A bottom sheet gets most of the window's height, scrolls the calendar and keeps Cancel / Apply in view.
    const isDesktop = useBreakpoint("md");
    const isShortViewport = useSyncExternalStore(subscribeShortViewport, getShortViewport, () => false);
    const isSheetNow = !isDesktop || isShortViewport;
    // Keep the layout chosen at open until the picker closes. Zooming back to 100% (Ctrl+0) with the sheet open used to
    // swap in the popover already open; it never got positioned (opacity 0 at 0,0) while the page stayed inert, so the
    // calendar vanished and the keyboard was stuck.
    const [sheetAtOpen, setSheetAtOpen] = useState<boolean | null>(null);
    const isSheet = sheetAtOpen ?? isSheetNow;
    // The preset column only fits a wide popover. Otherwise every preset goes in the calendar's wrapping preset row, so
    // zoomed (200%+) and mobile layouts keep Today, Yesterday, This week… instead of losing them.
    const isLarge = useBreakpoint("lg");
    const showPresetColumn = !isSheet && isLarge;

    const formattedStartDate = value?.start ? formatter.format(value.start.toDate(getLocalTimeZone())) : "Select date";
    const formattedEndDate = value?.end ? formatter.format(value.end.toDate(getLocalTimeZone())) : "Select date";

    const { minValue, maxValue } = props;
    const presets = useMemo(() => {
        const all = {
            today: { label: "Today", value: { start: now, end: now } },
            yesterday: { label: "Yesterday", value: { start: now.subtract({ days: 1 }), end: now.subtract({ days: 1 }) } },
            thisWeek: { label: "This week", value: { start: startOfWeek(now, locale), end: endOfWeek(now, locale) } },
            lastWeek: {
                label: "Last week",
                value: {
                    start: startOfWeek(now, locale).subtract({ weeks: 1 }),
                    end: endOfWeek(now, locale).subtract({ weeks: 1 }),
                },
            },
            thisMonth: { label: "This month", value: { start: startOfMonth(now), end: endOfMonth(now) } },
            lastMonth: {
                label: "Last month",
                value: {
                    start: startOfMonth(now).subtract({ months: 1 }),
                    end: endOfMonth(now).subtract({ months: 1 }),
                },
            },
            thisYear: { label: "This year", value: { start: startOfMonth(now.set({ month: 1 })), end: endOfMonth(now.set({ month: 12 })) } },
            lastYear: {
                label: "Last year",
                value: {
                    start: startOfMonth(now.set({ month: 1 }).subtract({ years: 1 })),
                    end: endOfMonth(now.set({ month: 12 }).subtract({ years: 1 })),
                },
            },
            allTime: {
                label: "All time",
                value: {
                    start: now.set({ year: 2000, month: 1, day: 1 }),
                    end: now,
                },
            },
        };
        // Presets ignored minValue / maxValue: with maxValue={today}, "This month" ended on the 31st, an invalid range that put
        // red error icons on both date fields (ACMS-4064). Clamp each preset to the allowed range; drop any wholly outside it.
        const clamp = (date: DateValue) => (maxValue && date.compare(maxValue) > 0 ? maxValue : minValue && date.compare(minValue) < 0 ? minValue : date);
        return Object.fromEntries(
            Object.entries(all)
                .filter(([, { value }]) => !(maxValue && value.start.compare(maxValue) > 0) && !(minValue && value.end.compare(minValue) < 0))
                .map(([key, preset]) => [key, { ...preset, value: { start: clamp(preset.value.start), end: clamp(preset.value.end) } }]),
        );
    }, [locale, now, minValue, maxValue]);

    const calendar = (
        <RangeCalendar
            focusedValue={focusedValue}
            onFocusChange={setFocusedValue}
            highlightedDates={highlightedDates}
            presets={
                showPresetColumn
                    ? {
                          lastWeek: presets.lastWeek,
                          lastMonth: presets.lastMonth,
                          lastYear: presets.lastYear,
                      }
                    : presets
            }
            showPresetsOnDesktop={!showPresetColumn}
        />
    );

    const handleCancel = () => {
        const before = valueAtOpen.current;
        const isChanged = value?.start?.toString() !== before?.start?.toString() || value?.end?.toString() !== before?.end?.toString();
        if (isChanged) setValue(before);
        onCancel?.();
    };

    const renderActions = (close: () => void) => <PickerActions close={close} onCancel={handleCancel} onApply={onApply} />;

    return (
        <AriaDateRangePicker
            aria-label="Date range picker"
            shouldCloseOnSelect={false}
            {...props}
            value={value}
            onChange={setValue}
            onOpenChange={(isOpen) => {
                if (isOpen) valueAtOpen.current = value;
                setSheetAtOpen(isOpen ? isSheetNow : null);
                onOpenChange?.(isOpen);
            }}
        >
            <AriaGroup>
                {/* React Aria labels the trigger "Calendar" by default, hiding the chosen range from screen readers. */}
                <Button
                    size={size}
                    color="secondary"
                    iconLeading={CalendarIcon}
                    aria-label={value ? `${formattedStartDate} – ${formattedEndDate}` : "Choose dates"}
                >
                    {!value ? <span className="text-placeholder">Select dates</span> : `${formattedStartDate} – ${formattedEndDate}`}
                </Button>
            </AriaGroup>
            {isSheet ? (
                // "xl" (720px) fits the two-month calendar a short desktop window shows.
                <BottomSheet size="xl" isDismissable aria-label="Date range picker">
                    {({ close }) => (
                        <>
                            <BottomSheet.Content className="items-center">{calendar}</BottomSheet.Content>
                            <BottomSheet.Footer>{renderActions(close)}</BottomSheet.Footer>
                        </>
                    )}
                </BottomSheet>
            ) : (
                <AriaPopover
                    placement="bottom end"
                    offset={8}
                    className={({ isEntering, isExiting }) =>
                        cx(
                            // transition-none: without it screen-reader opens lose focus (see select/popover.tsx).
                            "max-w-[calc(100vw-24px)] origin-(--trigger-anchor-point) overflow-auto rounded-2xl bg-primary shadow-xl ring ring-secondary_alt outline-hidden transition-none will-change-transform",
                            isEntering &&
                                "duration-150 ease-out animate-in fade-in placement-right:slide-in-from-left-0.5 placement-top:slide-in-from-bottom-0.5 placement-bottom:slide-in-from-top-0.5",
                            isExiting &&
                                "duration-100 ease-in animate-out fade-out placement-right:slide-out-to-left-0.5 placement-top:slide-out-to-bottom-0.5 placement-bottom:slide-out-to-top-0.5",
                        )
                    }
                >
                    <AriaDialog aria-label="Date range picker" className="flex outline-hidden">
                        {({ close }) => (
                            <>
                                {showPresetColumn && (
                                    <div className="flex w-38 flex-col gap-0.5 border-r border-solid border-secondary p-3">
                                        {Object.values(presets).map((preset) => (
                                            <RangePresetButton
                                                key={preset.label}
                                                value={preset.value}
                                                onClick={() => {
                                                    setValue(preset.value);
                                                    setFocusedValue(preset.value.start);
                                                }}
                                            >
                                                {preset.label}
                                            </RangePresetButton>
                                        ))}
                                    </div>
                                )}
                                <div className="flex flex-col">
                                    {calendar}
                                    <div className="border-t border-secondary p-4">{renderActions(close)}</div>
                                </div>
                            </>
                        )}
                    </AriaDialog>
                </AriaPopover>
            )}
        </AriaDateRangePicker>
    );
};
