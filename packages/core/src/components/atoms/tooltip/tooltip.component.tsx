import {
	autoUpdate,
	computePosition,
	flip,
	offset,
	Placement,
	shift,
	Strategy,
} from '@floating-ui/dom';
import {
	Component,
	Element,
	Event,
	EventEmitter,
	h,
	Listen,
	Prop,
	Watch,
} from '@stencil/core';

import { ThemedHost } from '../../../internal/themed-host.component';
import { cn } from '../../../utils/cn';

@Component({
	tag: 'p-tooltip',
	styleUrl: 'tooltip.component.css',
	shadow: true,
})
export class Tooltip {
	/**
	 * The variant of the popover
	 */
	@Prop() variant: 'default' | 'informative' | 'error' = 'default';

	/**
	 * The trigger type of the tooltip
	 */
	@Prop() triggerType: 'hover' | 'click' | 'manual' = 'hover';

	/**
	 * The content of the popover
	 */
	@Prop() content: string;

	/**
	 * The placement of the popover
	 */
	@Prop() placement: Placement;

	/**
	 * The offset of the popover
	 */
	@Prop() offset: number = 8;

	/**
	 * The strategy of the popover placement
	 */
	@Prop() strategy: Strategy = 'absolute';

	/**
	 * Wether the tooltip can be shown by user input
	 */
	@Prop() enableUserInput: boolean = true;

	/**
	 * Wether to show the popover
	 */
	@Prop() show: boolean = false;

	/**
	 * Wether to someone can manually close the popover
	 */
	@Prop() canManuallyClose: boolean = true;

	/**
	 * Open change event
	 */
	@Event({
		bubbles: false,
	})
	isOpen: EventEmitter<boolean>;

	/**
	 * The host element
	 */
	@Element() private _el: HTMLElement;

	private _hasContentSlot = false;

	private _loaded = false;
	private _popover: HTMLElement;
	private _cleanup: () => void;
	private _hidden = true;

	componentWillLoad() {
		this._hasContentSlot = !!this._el.querySelector(
			':scope > [slot="content"]'
		);
	}

	componentShouldUpdate() {
		this._update();
	}

	disconnectedCallback() {
		if (!this._cleanup) {
			return;
		}

		this._cleanup();
		this._cleanup = null;
	}

	render() {
		return (
			<ThemedHost
				data-filled={this.content?.length > 0 || this._hasContentSlot}
			>
				<slot name='trigger' />

				<div
					class={cn(
						`pointer-events-none z-tooltip inline-block opacity-0 transition-opacity`,
						{
							fixed: this.strategy === 'fixed',
							absolute: this.strategy === 'absolute',
							'w-full max-w-full': this.variant === 'error',
							'w-max': this.variant !== 'error',
						}
					)}
					data-placement={this.placement}
					ref={el => this._load(el)}
					role='popover'
				>
					<p-popover-container variant={this.variant}>
						{this.content ?? <slot name='content' />}
					</p-popover-container>
				</div>
			</ThemedHost>
		);
	}

	@Listen('click', { capture: true })
	protected clickHandler() {
		if (this.triggerType === 'hover' || !this.enableUserInput) {
			return;
		}

		if (!this._popover) {
			return;
		}

		if (Object.hasOwn(this._popover.dataset, 'show')) {
			return;
		}

		this._show();
	}

	@Listen('click', { target: 'document', capture: true })
	protected documentClickHandler() {
		if (this.triggerType === 'hover' || !this.canManuallyClose || this.show) {
			return;
		}

		if (!this._popover) {
			return;
		}

		if (!Object.hasOwn(this._popover.dataset, 'show')) {
			return;
		}

		this._hide();
	}

	@Listen('mouseenter')
	@Listen('focus')
	protected mouseEnterHandler() {
		if (this.triggerType !== 'hover' || !this.enableUserInput) {
			return;
		}

		this._show();
	}

	@Listen('mouseleave')
	@Listen('blur')
	protected mouseLeaveHandler() {
		if (this.show || this.triggerType !== 'hover' || !this.enableUserInput) {
			return;
		}

		this._hide();
	}

	@Watch('show')
	onShowChange(show: boolean) {
		if (!this._popover) {
			return;
		}

		if (show && !Object.hasOwn(this._popover.dataset, 'show')) {
			return this._show();
		}

		return this._hide();
	}

	@Watch('content')
	onContentChange(content: string) {
		if (!content || content.length > 0) {
			return;
		}

		this._hide();
	}

	private _show() {
		if (!this._loaded) {
			return;
		}

		this._hidden = false;
		if (!this.content?.length && !this._hasContentSlot) {
			if (Object.hasOwn(this._popover.dataset, 'show')) {
				this._hide();
			}

			return;
		}

		this._cleanup = autoUpdate(this._el, this._popover, () => this._update());

		// Make the popover visible
		this._popover.dataset.show = '';

		this._popover.classList.remove('opacity-0', 'pointer-events-none');
		this._popover.classList.add('opacity-100', 'pointer-events-auto');

		// Update its position
		this.isOpen.emit(true);
	}

	private _hide() {
		if (!this._loaded) {
			return;
		}

		this._hidden = true;
		setTimeout(
			() => {
				if (!this._hidden) {
					return;
				}

				if (this._cleanup) {
					this._cleanup();
					this._cleanup = null;
				}

				// Hide the popover
				delete this._popover.dataset.show;

				this._popover.classList.remove('opacity-100', 'pointer-events-auto');
				this._popover.classList.add('opacity-0', 'pointer-events-none');

				this.isOpen.emit(false);
			},
			this.variant === 'error' ? 0 : 500
		);
	}

	private _load(popover: HTMLElement) {
		this._popover = popover;

		if (popover) {
			this._update();
			this._loaded = true;

			if (this.show) {
				setTimeout(() => this._show(), 100);
			}
		}
	}

	private _update() {
		if (!this._popover) {
			return;
		}

		computePosition(this._el, this._popover, {
			placement:
				this.variant === 'error' && !this.placement
					? 'bottom-start'
					: (this.placement ?? 'top'),
			strategy: this.strategy,

			middleware: [offset(this.offset), flip(), shift()],
		}).then(({ x, y, placement }) => {
			this._popover.dataset.placement = placement;
			Object.assign(this._popover.style, {
				top: `${y}px`,
				left: `${x}px`,
			});
		});
	}
}
