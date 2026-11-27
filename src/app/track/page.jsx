"use client";

import { useCallback, useEffect, useRef, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
    Search,
    Receipt,
    Clock,
    ChefHat,
    Package,
    CircleCheck as CheckCircle2,
    Flame,
    ArrowRight,
    Mail,
    MapPin,
    Store,
    Truck,
    XCircle,
} from 'lucide-react';

import { trackOrderByNumber } from '@/api/orders';
import { apiErrorMessage, formatPrice } from '@/lib/format';

// How often the page re-checks an open order. The backend has no push channel
// yet, so this is the live-update mechanism (see BACKEND_HANDOFF.md).
const POLL_MS = 10000;
const FINAL_STATUSES = ['COMPLETED', 'CANCELLED'];

function maskEmail(email = '') {
    const [name, domain] = email.split('@');
    if (!domain) return '';
    return `${name.slice(0, 2)}${'•'.repeat(Math.max(1, name.length - 2))}@${domain}`;
}

function maskPhone(phone = '') {
    const digits = phone.replace(/\D/g, '');
    return digits.length > 4 ? `••••${digits.slice(-4)}` : '';
}

const STATUS_STEPS = [
    { key: 'received', statuses: ['PENDING'], label: 'Order Received', icon: Receipt, desc: 'Your order is in the system' },
    { key: 'preparing', statuses: ['CONFIRMED', 'PREPARING'], label: 'Preparing', icon: ChefHat, desc: 'Our team is cooking your food' },
    { key: 'ready', statuses: ['READY'], label: 'Ready', icon: Package, desc: 'Your order is ready for pickup/delivery' },
    { key: 'completed', statuses: ['COMPLETED'], label: 'Completed', icon: CheckCircle2, desc: 'Enjoy your meal!' },
];

const STATUS_LABELS = {
    PENDING: 'Received',
    CONFIRMED: 'Confirmed',
    PREPARING: 'Preparing',
    READY: 'Ready',
    COMPLETED: 'Completed',
    CANCELLED: 'Cancelled',
};

function getCurrentStepIndex(status) {
    return STATUS_STEPS.findIndex((step) => step.statuses.includes(status));
}

export default function TrackPage() {
    return (
        <Suspense fallback={
            <div className="pt-24 min-h-dvh flex items-center justify-center">
                <Flame className="h-12 w-12 text-scorch-500 animate-pulse" />
            </div>
        }>
            <TrackContent />
        </Suspense>
    );
}

function TrackContent() {
    const searchParams = useSearchParams();
    const [orderInput, setOrderInput] = useState('');
    const [searching, setSearching] = useState(false);
    const [error, setError] = useState('');
    const [order, setOrder] = useState(null);
    const autoTrackedRef = useRef(false);
    const justPlaced = searchParams.get('order') && order?.orderNumber === searchParams.get('order').trim().toUpperCase();

    const loadOrder = useCallback(async (orderNumber) => {
        if (!orderNumber) return;
        setSearching(true);
        setError('');
        try {
            const data = await trackOrderByNumber(orderNumber.trim().toUpperCase());
            setOrder(data);
        } catch (e) {
            setOrder(null);
            setError(
                e?.response?.status === 404
                    ? 'No order found with this number. Please check it and try again.'
                    : apiErrorMessage(e, 'We could not load your order. Please try again.')
            );
        } finally {
            setSearching(false);
        }
    }, []);

    // Auto-track when arriving from checkout (?order=SCR-...)
    useEffect(() => {
        if (autoTrackedRef.current) return;
        const queryOrder = searchParams.get('order');
        if (queryOrder) {
            autoTrackedRef.current = true;
            setOrderInput(queryOrder);
            loadOrder(queryOrder);
        }
    }, [searchParams, loadOrder]);

    // Live status: re-check while the order is open and the tab is visible.
    const orderNumber = order?.orderNumber;
    const orderStatus = order?.status;
    useEffect(() => {
        if (!orderNumber || FINAL_STATUSES.includes(orderStatus)) return undefined;
        const refresh = async () => {
            if (document.visibilityState !== 'visible') return;
            try {
                setOrder(await trackOrderByNumber(orderNumber));
            } catch {
                // keep showing the last known status; the next tick retries
            }
        };
        const timer = window.setInterval(refresh, POLL_MS);
        document.addEventListener('visibilitychange', refresh);
        return () => {
            window.clearInterval(timer);
            document.removeEventListener('visibilitychange', refresh);
        };
    }, [orderNumber, orderStatus]);

    const handleTrackSubmit = (event) => {
        event.preventDefault();
        if (!orderInput.trim()) return;
        loadOrder(orderInput);
    };

    const isCancelled = order?.status === 'CANCELLED';
    const currentStepIndex = order ? getCurrentStepIndex(order.status) : -1;

    return (
        <div className="pt-24 pb-20 bg-ink-50 min-h-dvh">
            <div className="container-sc">
                <div className="flex items-center gap-2 mb-4">
                    <Flame className="h-5 w-5 text-scorch-500" />
                    <span className="text-eyebrow">Order Tracking</span>
                </div>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-wide text-ink-900 leading-none mb-8">
                    WHERE&apos;S MY <span className="text-gradient-scorch">ORDER?</span>
                </h1>

                <div className="max-w-xl mb-6">
                    <div className="flex gap-2 mb-4">
                        <span className="chip bg-scorch-500 text-white">
                            <Receipt className="h-4 w-4" />
                            Track by Order Number
                        </span>
                    </div>

                    {(
                        <form onSubmit={handleTrackSubmit} className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-500" />
                            <input
                                type="text"
                                value={orderInput}
                                onChange={(e) => setOrderInput(e.target.value)}
                                placeholder="Order number, e.g. SCR-12345678"
                                aria-label="Order number"
                                autoCapitalize="characters"
                                autoComplete="off"
                                spellCheck={false}
                                enterKeyHint="search"
                                dir="ltr"
                                className="w-full bg-white border border-ink-200 rounded-full pl-12 pr-32 py-4 text-ink-900 placeholder-ink-400 focus:outline-none focus:border-scorch-500 focus:ring-2 focus:ring-scorch-500/15 transition-all shadow-soft"
                            />
                            <button type="submit" disabled={searching} aria-label="Track order" className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary btn-sm disabled:opacity-60">
                                {searching ? '...' : 'Track'}
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </form>
                    )}

                    {error && (
                        <div role="alert" className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 flex items-center gap-2">
                            <XCircle className="h-4 w-4 shrink-0" />
                            {error}
                        </div>
                    )}
                </div>

                {!order && !error && (
                    <div className="card max-w-xl p-10 flex flex-col items-center gap-3 text-center">
                        <Receipt className="h-10 w-10 text-ink-300" />
                        <p className="font-semibold text-ink-800">No order loaded yet</p>
                        <p className="text-sm text-ink-500">
                            Enter the order number from your confirmation to see its live status.
                        </p>
                    </div>
                )}

                {order && (
                <div className="space-y-8">
                    {justPlaced && (
                        <div role="status" className="rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                            <p className="font-bold">Order placed. The restaurant has received it.</p>
                            <p className="mt-1">Save your order number <span className="font-bold">{order.orderNumber}</span> to check on it later. This page updates automatically.</p>
                        </div>
                    )}
                    <div className="card overflow-hidden">
                        <div className="p-6 border-b border-ink-200 flex items-center justify-between flex-wrap gap-4">
                            <div>
                                <p className="text-xs text-ink-500 uppercase tracking-wider">Order Number</p>
                                <p className="font-display text-3xl text-ink-900 tracking-wide">{order.orderNumber}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-ink-500 uppercase tracking-wider">Status</p>
                                <span className={`chip mt-1 ${isCancelled ? 'bg-red-50 text-red-500' : 'bg-scorch-50 text-scorch-600'}`}>
                                    {STATUS_LABELS[order.status] || order.status}
                                </span>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-ink-500 uppercase tracking-wider">Estimated Time</p>
                                <p className="text-lg font-bold text-scorch-600 flex items-center gap-1.5 justify-end">
                                    <Clock className="h-4 w-4" />
                                    {order.estimatedMinutes ? `${order.estimatedMinutes} min` : '—'}
                                </p>
                            </div>
                        </div>

                        {isCancelled ? (
                            <div className="p-6 sm:p-8">
                                <div className="rounded-2xl border border-red-200 bg-red-50 p-6 flex items-start gap-4">
                                    <XCircle className="h-6 w-6 text-red-500 shrink-0" />
                                    <div>
                                        <p className="font-bold text-red-600">This order was cancelled</p>
                                        <p className="text-sm text-red-500 mt-1">
                                            If you think this is a mistake, please contact the restaurant.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                        <div className="p-6 sm:p-8">
                            <div className="relative">
                                <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-ink-200" />
                                <div
                                    className="absolute left-6 top-6 w-0.5 bg-scorch-500 transition-all duration-700"
                                    style={{
                                        height: `calc(${(Math.max(currentStepIndex, 0) / (STATUS_STEPS.length - 1)) * 100}% - 3rem)`,
                                    }}
                                />
                                <div className="space-y-8">
                                    {STATUS_STEPS.map((step, stepIdx) => {
                                        const isComplete = stepIdx <= currentStepIndex;
                                        const isCurrent = stepIdx === currentStepIndex;
                                        const StepIcon = step.icon;

                                        return (
                                            <div key={step.key} className="flex items-center gap-4 relative">
                                                <div
                                                    className={`flex h-12 w-12 items-center justify-center rounded-full z-10 ${isComplete
                                                        ? 'bg-scorch-500 text-white'
                                                        : isCurrent
                                                            ? 'bg-scorch-500 text-white scale-110 shadow-scorch'
                                                            : 'bg-ink-100 text-ink-500'
                                                        }`}
                                                >
                                                    {isComplete ? (
                                                        <CheckCircle2 className="h-6 w-6" />
                                                    ) : (
                                                        <StepIcon className="h-6 w-6" />
                                                    )}
                                                </div>
                                                <div>
                                                    <p className={`font-bold ${isComplete || isCurrent ? 'text-ink-900' : 'text-ink-500'}`}>
                                                        {step.label}
                                                    </p>
                                                    <p className={`text-sm ${isComplete || isCurrent ? 'text-ink-500' : 'text-ink-300'}`}>
                                                        {step.desc}
                                                    </p>
                                                    {isCurrent && (
                                                        <span className="inline-flex items-center gap-1 mt-1 text-xs font-semibold text-scorch-600">
                                                            <span className="h-2 w-2 rounded-full bg-scorch-500" />
                                                            In progress
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                        )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="card overflow-hidden">
                            <div className="p-5 border-b border-ink-200">
                                <h3 className="font-bold text-ink-900">Items</h3>
                            </div>
                            <div className="p-5 space-y-3">
                                {order.items.map((item) => (
                                    <div key={item.id} className="flex items-start justify-between gap-3">
                                        <div className="flex-1">
                                            <p className="text-sm font-bold text-ink-900">
                                                {item.quantity}× {item.productName}
                                            </p>
                                            {item.selectedOptions && item.selectedOptions.length > 0 && (
                                                <p className="text-xs text-ink-500 mt-0.5">
                                                    {item.selectedOptions.map((o) => o.name).join(', ')}
                                                </p>
                                            )}
                                            {item.specialInstructions && (
                                                <p className="text-xs text-ink-500 italic mt-0.5">&quot;{item.specialInstructions}&quot;</p>
                                            )}
                                        </div>
                                        <span className="text-sm font-semibold text-ink-600 shrink-0">
                                            {formatPrice(item.lineTotal)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <div className="p-5 border-t border-ink-200 space-y-1.5">
                                <div className="flex justify-between text-sm">
                                    <span className="text-ink-500">Subtotal</span>
                                    <span className="text-ink-700">{formatPrice(order.subtotal)}</span>
                                </div>
                                {Number(order.deliveryFee) > 0 && (
                                    <div className="flex justify-between text-sm">
                                        <span className="text-ink-500">Delivery</span>
                                        <span className="text-ink-700">{formatPrice(order.deliveryFee)}</span>
                                    </div>
                                )}
                                {Number(order.taxAmount) > 0 && (
                                    <div className="flex justify-between text-sm">
                                        <span className="text-ink-500">Tax</span>
                                        <span className="text-ink-700">{formatPrice(order.taxAmount)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between pt-2 border-t border-ink-200">
                                    <span className="font-bold text-ink-900">Total</span>
                                    <span className="font-bold text-scorch-600">{formatPrice(order.totalAmount)}</span>
                                </div>
                            </div>
                        </div>

                        <div className="card overflow-hidden">
                            <div className="p-5 border-b border-ink-200">
                                <h3 className="font-bold text-ink-900">Order Details</h3>
                            </div>
                            <div className="p-5 space-y-4">
                                <div className="flex items-center gap-3">
                                    {order.fulfillmentType === 'DELIVERY' ? (
                                        <Truck className="h-5 w-5 text-scorch-500" />
                                    ) : (
                                        <Store className="h-5 w-5 text-scorch-500" />
                                    )}
                                    <div>
                                        <p className="text-xs text-ink-500 uppercase tracking-wider">Order Type</p>
                                        <p className="text-sm font-semibold text-ink-900 capitalize">
                                            {order.fulfillmentType?.toLowerCase()}
                                            {order.location?.name ? ` · ${order.location.name}` : ''}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Mail className="h-5 w-5 text-scorch-500" />
                                    <div>
                                        <p className="text-xs text-ink-500 uppercase tracking-wider">Contact</p>
                                        <p className="text-sm font-semibold text-ink-900">{order.customerName}</p>
                                        {/* Contact details are masked: anyone with an order number can open this page. */}
                                        <p className="text-xs text-ink-500">{maskEmail(order.customerEmail)}</p>
                                        {order.customerPhone && <p className="text-xs text-ink-500">{maskPhone(order.customerPhone)}</p>}
                                    </div>
                                </div>
                                {order.deliveryAddressSnapshot && (
                                    <div className="flex items-center gap-3">
                                        <MapPin className="h-5 w-5 text-scorch-500" />
                                        <div>
                                            <p className="text-xs text-ink-500 uppercase tracking-wider">Delivery To</p>
                                            <p className="text-sm font-semibold text-ink-900">
                                                {[
                                                    order.deliveryAddressSnapshot.street,
                                                    order.deliveryAddressSnapshot.building,
                                                    order.deliveryAddressSnapshot.city,
                                                ]
                                                    .filter(Boolean)
                                                    .join(', ')}
                                            </p>
                                        </div>
                                    </div>
                                )}
                                {order.location?.addressLine && (
                                    <div className="flex items-center gap-3">
                                        <Store className="h-5 w-5 text-scorch-500" />
                                        <div>
                                            <p className="text-xs text-ink-500 uppercase tracking-wider">From</p>
                                            <p className="text-sm font-semibold text-ink-900">
                                                {order.location.addressLine}, {order.location.city}
                                            </p>
                                        </div>
                                    </div>
                                )}
                                <div className="flex items-center gap-3">
                                    <Clock className="h-5 w-5 text-scorch-500" />
                                    <div>
                                        <p className="text-xs text-ink-500 uppercase tracking-wider">Placed At</p>
                                        <p className="text-sm font-semibold text-ink-900">
                                            {new Date(order.createdAt).toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                                {order.notes && (
                                    <div className="rounded-2xl bg-ink-50 border border-ink-200 p-3">
                                        <p className="text-xs text-ink-500 uppercase tracking-wider mb-1">Notes</p>
                                        <p className="text-sm text-ink-600">{order.notes}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                )}
            </div>
        </div>
    );
}