import { newSpecPage } from '@stencil/core/testing';

import { PopoverContainer } from '../popover-container.component';

describe('p-popover-container', () => {
	it('renders', async () => {
		const { root } = await newSpecPage({
			components: [PopoverContainer],
			html: '<p-popover-container></p-popover-container>',
		});
		expect(root).toEqualHtml(`
      <p-popover-container class="p-popover-container">
        <mock:shadow-root>
        </mock:shadow-root>
      </p-popover-container>
    `);
	});
});
