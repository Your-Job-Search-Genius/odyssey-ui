"use client";

import { useState } from "react";
import { Button } from "@/components/base/buttons/button";
import { Form } from "@/components/base/form/form";
import { Rating } from "@/components/base/rating/rating";

export const DefaultDemo = () => <Rating label="How was your session?" hint="1 star is poor, 5 stars is excellent." />;

export const SizesDemo = () => (
    <div className="flex flex-col gap-6">
        <Rating size="sm" label="Small" defaultValue={3} />
        <Rating size="md" label="Medium" defaultValue={3} />
        <Rating size="lg" label="Large" defaultValue={3} />
    </div>
);

const MEANINGS = ["Poor", "Fair", "Good", "Very good", "Excellent"];

export const ControlledDemo = () => {
    const [rating, setRating] = useState<number | null>(null);

    return (
        <Rating
            label="Rate your headshots"
            value={rating}
            onChange={setRating}
            getStarLabel={(star) => `${star} of 5, ${MEANINGS[star - 1]}`}
            hint={rating ? MEANINGS[rating - 1] : "Not rated yet"}
        />
    );
};

export const StatesDemo = () => (
    <div className="flex flex-col gap-6">
        <Rating label="Disabled" defaultValue={4} isDisabled />
        <Rating label="Invalid" isRequired isInvalid hint="Choose a rating to continue." />
    </div>
);

export const InFormDemo = () => (
    <Form className="flex flex-col items-start gap-4" onSubmit={(event) => event.preventDefault()}>
        <Rating name="rating" label="How was your session?" isRequired />
        <Button type="submit">Send feedback</Button>
    </Form>
);
