/** Registry override for Rating (rating.tsx): usage guidance and examples docgen can't extract. */
export const componentMeta = {
    description:
        "Star rating input for feedback, reviews, surveys and satisfaction scores (1-5 by default). Props: value/onChange (numbers; null = not rated) or defaultValue, stars, size sm|md|lg, label, hint, name, isRequired, isInvalid, isDisabled, getStarLabel (screen-reader name per star). RatingStars is the read-only display.",
    variants: { size: ["sm", "md", "lg"] },
    a11y: 'A radiogroup of native radios named "1 star", "2 stars"... Screen readers announce radio buttons: that is the standard pattern for a rating. Give it a label (or aria-label). Tab enters at the chosen star, arrow keys move and select. Use getStarLabel to translate the names or add meaning ("1 star, poor").',
    doNot: [
        "Do not build a rating from ButtonGroup or RadioGroup -- its options are announced as bare numbers.",
        "Do not use Rating to show an average or past score -- use RatingStars, which also supports partial stars.",
    ],
    examples: [
        {
            title: "In a form",
            code: '<Form onSubmit={handleSubmit}>\n  <Rating name="rating" label="How was your session?" isRequired />\n  <Button type="submit">Send feedback</Button>\n</Form>',
        },
        {
            title: "Controlled",
            code: '<Rating label="Rate your headshots" value={rating} onChange={setRating} hint="1 star is poor, 5 stars is excellent." />',
        },
    ],
};
