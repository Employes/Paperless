import { Component, inject, signal } from '@angular/core';

import {
	PButton,
	ToastService,
	PToastVariants,
} from '../../../../../paperless/src/public-api';

@Component({
	templateUrl: 'toast.component.html',
	standalone: true,
	imports: [PButton],
})
export class ToastComponent {
	private readonly _toast = inject(ToastService);

	public variants = {
		neutral: PToastVariants.Neutral,
		positive: PToastVariants.Positive,
		biased: PToastVariants.Biased,
		negative: PToastVariants.Negative,
	};

	showToast(variant: PToastVariants) {
		this._toast.show(
			variant,
			'This is a toast message This is a toast message This is a toast message This is a toast message ',
			variant,
			{
				delay: 'infinite',
			}
		);
	}

	showActionToast() {
		const loading = signal(false);
		this._toast.show(
			'Action with loading',
			'This one has an action',
			PToastVariants.Positive,
			{
				delay: 'infinite',
				action: async dir => {
					loading.set(true);
					await new Promise(resolve => setTimeout(resolve, 1000));
					loading.set(false);
					dir?.doDismiss();
				},
				actionLoading: loading,
			}
		);
	}
}
