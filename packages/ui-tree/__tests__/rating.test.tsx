/** Rating's screen-reader names, number <-> string value mapping and form behavior. Lives here because packages/ui has no DOM tests. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Form } from "@/components/base/form/form";
import { Rating } from "@/components/base/rating/rating";

const radio = (name: string) => screen.getByRole("radio", { name }) as HTMLInputElement;

describe("Rating", () => {
    afterEach(cleanup);

    it("is a named group whose options say what they mean, not just a number", () => {
        render(<Rating label="Rate your visit" hint="1 is poor, 5 is great" />);
        const group = screen.getByRole("radiogroup", { name: "Rate your visit" });
        expect(document.getElementById(group.getAttribute("aria-describedby") ?? "")?.textContent).toBe("1 is poor, 5 is great");
        expect(screen.getAllByRole("radio").map((r) => r.getAttribute("aria-label"))).toEqual(["1 star", "2 stars", "3 stars", "4 stars", "5 stars"]);
        expect(screen.getAllByRole("radio").some((r) => (r as HTMLInputElement).checked)).toBe(false);
    });

    it("reports numbers and submits the value under its name", () => {
        const onChange = vi.fn();
        const { container } = render(
            <Form>
                <Rating aria-label="Rating" name="score" onChange={onChange} />
            </Form>,
        );
        fireEvent.click(radio("4 stars"));
        expect(onChange).toHaveBeenCalledExactlyOnceWith(4);
        expect(new FormData(container.querySelector("form")!).get("score")).toBe("4");
    });

    it("stays controlled, and treats null and 0 as not rated", () => {
        const { rerender } = render(<Rating aria-label="Rating" value={null} />);
        fireEvent.click(radio("2 stars"));
        expect(radio("2 stars").checked).toBe(false);
        rerender(<Rating aria-label="Rating" value={2} />);
        expect(radio("2 stars").checked).toBe(true);
        rerender(<Rating aria-label="Rating" value={0} />);
        expect(radio("2 stars").checked).toBe(false);
    });

    it("blocks submit and shows an error when required and empty", () => {
        const { container } = render(
            <Form>
                <Rating aria-label="Rating" name="score" isRequired />
            </Form>,
        );
        // act(): React Aria shows the error when the browser fires "invalid", as a submit attempt does.
        act(() => expect(container.querySelector("form")!.checkValidity()).toBe(false));
        const group = screen.getByRole("radiogroup");
        expect(group.getAttribute("aria-invalid")).toBe("true");
        expect(group.querySelector("[slot=errorMessage]")?.textContent).toBeTruthy();
    });

    it("shows the hint as the error when invalid", () => {
        render(<Rating aria-label="Rating" isInvalid hint="Choose a rating" />);
        expect(screen.getByText("Choose a rating").className).toContain("text-error-primary");
        expect(screen.getByRole("radiogroup").getAttribute("aria-invalid")).toBe("true");
    });

    it("supports other scales and translated names", () => {
        render(<Rating aria-label="Note" stars={3} getStarLabel={(n) => `${n} sur 3`} />);
        expect(screen.getAllByRole("radio").map((r) => r.getAttribute("aria-label"))).toEqual(["1 sur 3", "2 sur 3", "3 sur 3"]);
    });
});
