import { html, nothing } from 'lit';

const meta = {
	title: 'Design System/Atoms/Popover Container',
	component: 'p-popover-container',
	args: {
		content: 'Some content',
	},
	argTypes: {
		content: {
			type: 'string',
		},
	},
};

export default meta;

export const Default = {
	render: ({
		content,
		variant }) =>
		html`
			<p-popover-container
						variant=${variant ?? nothing}
					>
						${content}
					</p-popover-container>
		`,
};
