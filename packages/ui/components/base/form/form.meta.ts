/** Registry override for Form (form.tsx): its props come from React Aria / the native form, so docgen extracts none. */
export const componentMeta = {
    description:
        'Form wrapper; use it instead of a raw <form>. Renders a native form, so Enter submits and FormData works. Takes every native form prop (onSubmit, action, className...) plus validationErrors (server errors keyed by field name) and validationBehavior native|aria. Put library fields and a <Button type="submit"> inside. For react-hook-form, use HookForm + FormField from base/form/hook-form.',
    a11y: "With isRequired fields, submitting while invalid is blocked and focus moves to the first invalid field. Add an aria-label (or aria-labelledby) to expose the form as a landmark.",
    doNot: ["Do not use a raw <form>, or a div with a click handler on the button -- Enter would not submit."],
    examples: [
        {
            title: "Basic",
            code: '<Form\n  className="flex flex-col gap-4"\n  onSubmit={(event) => {\n    event.preventDefault();\n    save(new FormData(event.currentTarget));\n  }}\n>\n  <Input isRequired name="code" label="Access code" />\n  <Button type="submit">Continue</Button>\n</Form>',
        },
    ],
};
