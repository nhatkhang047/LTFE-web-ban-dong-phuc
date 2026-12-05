import type { CheckoutDraft } from '@/types/checkout';

export function parseCheckoutDraft(value: unknown): CheckoutDraft {
    const draft = typeof value === 'object' && value !== null
        ? value as Record<string, unknown> : {};

    let parsedMethod: CheckoutDraft['paymentMethod'] = 'cod';
    if (draft.paymentMethod === 'bank_transfer') {
        parsedMethod = 'bank_transfer';
    } else if (draft.paymentMethod === 'vnpay') {
        parsedMethod = 'vnpay';
    }

    return {
        selectedAddressId: typeof draft.selectedAddressId === 'number' && Number.isSafeInteger(draft.selectedAddressId)
            ? draft.selectedAddressId : null,
        paymentMethod: parsedMethod,
        note: typeof draft.note === 'string' ? draft.note.slice(0, 500) : '',
    };
}
