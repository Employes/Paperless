import { Placement, Strategy } from '@floating-ui/dom';
import { Component, h, Prop } from '@stencil/core';

import { ThemedHost } from '../../../internal/themed-host.component';

@Component({
	tag: 'p-helper',
	styleUrl: 'helper.component.css',
	shadow: true,
})
export class Helper {
	/**
	 * The variant of the popover
	 */
	@Prop() variant: 'default' | 'informative' | 'error' = 'default';

	/**
	 * The strategy of the popover placement
	 */
	@Prop() strategy: Strategy = 'absolute';

	/**
	 * The placement of the helper popover
	 */
	@Prop() placement: Placement = 'top';

	render() {
		return (
			<ThemedHost>
				<p-tooltip
					class='flex'
					placement={this.placement}
					strategy={this.strategy}
					variant={this.variant}
				>
					<p-icon
						class='
        cursor-pointer text-storm-300
        hover:text-storm-500
        dark:text-hurricane-300
        dark:hover:text-hurricane-200
      '
						size='sm'
						slot='trigger'
						variant='question-circle'
					/>

					<div slot='content'>
						<slot />
					</div>
				</p-tooltip>
			</ThemedHost>
		);
	}
}
