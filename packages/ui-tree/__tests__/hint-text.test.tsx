/**
 * Regression: React Aria throws on a slot name the nearest TextContext doesn't
 * list, and Dialog lists no "errorMessage", so an invalid HintText directly in
 * a dialog crashed the page. Lives here because packages/ui has no DOM tests.
 */
import { cleanup, render, screen } from "@testing-library/react";
import { Dialog as AriaDialog } from "react-aria-components";
import { afterEach, describe, expect, it } from "vitest";
import { HintText } from "@/components/base/input/hint-text";
import { Input } from "@/components/base/input/input";
import { InputTags } from "@/components/base/input/input-tags";
import { InputTagsOuter } from "@/components/base/input/input-tags-outer";
import { MultiSelect } from "@/components/base/select/multi-select";

describe("HintText in a dialog", () => {
    afterEach(cleanup);

    it.each([
        ["HintText", <HintText isInvalid>Broken</HintText>],
        ["InputTags", <InputTags label="Tags" isInvalid hint="Broken" />],
        ["InputTagsOuter", <InputTagsOuter label="Tags" isInvalid hint="Broken" />],
        [
            "MultiSelect",
            <MultiSelect label="People" items={[]} isInvalid hint="Broken">
                {() => null}
            </MultiSelect>,
        ],
    ])("renders an invalid %s outside a field", (_name, element) => {
        render(<AriaDialog aria-label="Dialog">{element}</AriaDialog>);
        expect(screen.getByText("Broken").className).toContain("text-error-primary");
    });

    it("still links a field's error to its input", () => {
        render(
            <AriaDialog aria-label="Dialog">
                <Input label="Email" isInvalid hint="Broken" />
            </AriaDialog>,
        );
        const hint = screen.getByText("Broken");
        expect(hint.id).toBeTruthy();
        expect(screen.getByRole("textbox").getAttribute("aria-describedby")?.split(" ")).toContain(hint.id);
    });
});
