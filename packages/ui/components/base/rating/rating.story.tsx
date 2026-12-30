import type { FC } from "react";
import * as Ratings from "@/components/base/rating/rating.demo";

export default {
    title: "Base components/Rating",
    decorators: [
        (Story: FC) => (
            <div className="flex min-h-screen w-full bg-primary p-4">
                <Story />
            </div>
        ),
    ],
};

export const Default = () => <Ratings.DefaultDemo />;

export const Sizes = () => <Ratings.SizesDemo />;

export const Controlled = () => <Ratings.ControlledDemo />;

export const States = () => <Ratings.StatesDemo />;

export const InForm = () => <Ratings.InFormDemo />;
InForm.storyName = "Required, in a form";
