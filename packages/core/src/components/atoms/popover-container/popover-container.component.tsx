import { Component, Element, h, Prop } from '@stencil/core';
import { cva } from 'class-variance-authority';

import { ThemedHost } from '../../../internal/themed-host.component';

const popover = cva(
	[
		'inline-block px-2',
		'text-xs',
		'drop-shadow-3',
		'rounded-lg',

		'pointer-events-none',
	],
	{
		variants: {
			variant: {
				default: `
      max-w-[14.5rem] bg-storm-500 py-1 text-white
      dark:bg-hurricane-400
    `,
				informative: `
      max-w-[18rem] border border-solid border-storm-100
      dark:border-hurricane-800
    `,
				error: 'w-full max-w-full',
			},
		},
		compoundVariants: [
			{
				variant: ['default', 'informative'],
				class: 'w-max',
			},
			{
				variant: ['informative', 'error'],
				class: `
      bg-white py-2 text-storm-300
      dark:bg-hurricane-800 dark:text-hurricane-200
    `,
			},
		],
	}
);

@Component({
	tag: 'p-popover-container',
	styleUrl: 'popover-container.component.css',
	shadow: true,
})
export class PopoverContainer {
	/**
	 * The variant of the popover
	 */
	@Prop() variant: 'default' | 'informative' | 'error' = 'default';

	/**
	 * The host element
	 */
	@Element() private _el: HTMLElement;

	private _hasContentSlot = false;

	componentWillLoad() {
		this._hasContentSlot = !!this._el.querySelector(':scope > slot');
	}

	render() {
		return (
			<ThemedHost data-filled={this._hasContentSlot}>
				<div
					class={popover({
						variant: this.variant,
					})}
				>
					<div class='flex gap-2 whitespace-normal'>
						{this.variant === 'error' && (
							<div
								class='
          w-[2px] bg-negative-red-500
          dark:bg-negative-red-alternative
        '
							></div>
						)}

						<slot />
					</div>
				</div>
			</ThemedHost>
		);
	}
}
