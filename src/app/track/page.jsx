"use client";

import { useState } from 'react';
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
} from 'lucide-react';

const STATUS_STEPS = [
    { status: 'received', label: 'Order Received', icon: Receipt, desc: 'Your order is in the system' },
    { status: 'preparing', label: 'Preparing', icon: ChefHat, desc: 'Our team is cooking your food' },
    { status: 'ready', label: 'Ready', icon: Package, desc: 'Your order is ready for pickup/delivery' },
    { status: 'completed', label: 'Completed', icon: CheckCircle2, desc: 'Enjoy your meal!' },
];

const STATUS_ORDER = ['received', 'preparing', 'ready', 'completed'];

const order = {
    order_number: 'SCR-849201',
    status: 'preparing',
    order_type: 'delivery',
    customer_name: 'John Doe',
    customer_email: 'john@example.com',
    customer_phone: '+962 79 123 4567',
    delivery_address: '7th Circle, Zahran St, Apt 4B, Amman',
    subtotal: 25.0,
    delivery_fee: 3.99,
    tax: 2.06,
    total: 31.05,
    estimated_minutes: 25,
    created_at: '2026-08-13T11:30:00.000Z',
    notes: 'Ring the doorbell twice, please.',
};

const orderItems = [
    {
        id: '1',
        menu_item_name: 'Double Fire Burger',
        quantity: 2,
        line_total: 20.0,
        selected_options: [{ option: 'Extra Cheese' }, { option: 'Bacon' }],
        special_instructions: 'No onions',
    },
    {
        id: '2',
        menu_item_name: 'Orange Juice',
        quantity: 1,
        line_total: 5.0,
        selected_options: [{ option: 'Large Size' }],
    },
];

const currentStepIndex = STATUS_ORDER.indexOf(order.status);

export default function TrackPage() {
    const [searchMode, setSearchMode] = useState('order');

    return (
        <div className="pt-24 pb-20 bg-ink-50 min-h-screen">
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
                        <button
                            onClick={() => setSearchMode('order')}
                            className={`chip ${searchMode === 'order'
                                ? 'bg-scorch-500 text-white'
                                : 'bg-white border border-ink-200 text-ink-600 hover:bg-ink-100'
                                }`}
                        >
                            <Receipt className="h-4 w-4" />
                            Track by Order Number
                        </button>
                        <button
                            onClick={() => setSearchMode('email')}
                            className={`chip ${searchMode === 'email'
                                ? 'bg-scorch-500 text-white'
                                : 'bg-white border border-ink-200 text-ink-600 hover:bg-ink-100'
                                }`}
                        >
                            <Mail className="h-4 w-4" />
                            View Order History
                        </button>
                    </div>

                    {searchMode === 'order' ? (
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-400" />
                            <input
                                type="text"
                                placeholder="Enter your order number (e.g. SCR-849201)"
                                className="w-full bg-white border border-ink-200 rounded-full pl-12 pr-32 py-4 text-ink-900 placeholder-ink-400 focus:outline-none focus:border-scorch-500 focus:ring-2 focus:ring-scorch-500/15 transition-all shadow-soft"
                            />
                            <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary btn-sm">
                                Track
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </div>
                    ) : (
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-400" />
                            <input
                                type="email"
                                placeholder="your@email.com"
                                className="w-full bg-white border border-ink-200 rounded-full pl-12 pr-32 py-4 text-ink-900 placeholder-ink-400 focus:outline-none focus:border-scorch-500 focus:ring-2 focus:ring-scorch-500/15 transition-all shadow-soft"
                            />
                            <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary btn-sm">
                                Find
                            </button>
                        </div>
                    )}
                </div>

                <div className="space-y-8">
                    <div className="card overflow-hidden">
                        <div className="p-6 border-b border-ink-200 flex items-center justify-between flex-wrap gap-4">
                            <div>
                                <p className="text-xs text-ink-400 uppercase tracking-wider">Order Number</p>
                                <p className="font-display text-3xl text-ink-900 tracking-wide">{order.order_number}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-ink-400 uppercase tracking-wider">Estimated Time</p>
                                <p className="text-lg font-bold text-scorch-600 flex items-center gap-1.5">
                                    <Clock className="h-4 w-4" />
                                    {order.estimated_minutes} min
                                </p>
                            </div>
                        </div>

                        <div className="p-6 sm:p-8">
                            <div className="relative">
                                <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-ink-200" />
                                <div
                                    className="absolute left-6 top-6 w-0.5 bg-scorch-500"
                                    style={{
                                        height: `calc(${(currentStepIndex / (STATUS_STEPS.length - 1)) * 100}% - 3rem)`,
                                    }}
                                />
                                <div className="space-y-8">
                                    {STATUS_STEPS.map((step) => {
                                        const idx = STATUS_ORDER.indexOf(step.status);
                                        const isComplete = idx < currentStepIndex;
                                        const isCurrent = idx === currentStepIndex;
                                        const StepIcon = step.icon;

                                        return (
                                            <div key={step.status} className="flex items-center gap-4 relative">
                                                <div
                                                    className={`flex h-12 w-12 items-center justify-center rounded-full z-10 ${isComplete
                                                        ? 'bg-scorch-500 text-white'
                                                        : isCurrent
                                                            ? 'bg-scorch-500 text-white scale-110 shadow-scorch'
                                                            : 'bg-ink-100 text-ink-400'
                                                        }`}
                                                >
                                                    {isComplete ? (
                                                        <CheckCircle2 className="h-6 w-6" />
                                                    ) : (
                                                        <StepIcon className="h-6 w-6" />
                                                    )}
                                                </div>
                                                <div>
                                                    <p className={`font-bold ${isComplete || isCurrent ? 'text-ink-900' : 'text-ink-400'}`}>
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
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="card overflow-hidden">
                            <div className="p-5 border-b border-ink-200">
                                <h3 className="font-bold text-ink-900">Items</h3>
                            </div>
                            <div className="p-5 space-y-3">
                                {orderItems.map((item) => (
                                    <div key={item.id} className="flex items-start justify-between gap-3">
                                        <div className="flex-1">
                                            <p className="text-sm font-bold text-ink-900">
                                                {item.quantity}× {item.menu_item_name}
                                            </p>
                                            {item.selected_options && item.selected_options.length > 0 && (
                                                <p className="text-xs text-ink-400 mt-0.5">
                                                    {item.selected_options.map((o) => o.option).join(', ')}
                                                </p>
                                            )}
                                            {item.special_instructions && (
                                                <p className="text-xs text-ink-400 italic mt-0.5">&quot;{item.special_instructions}&quot;</p>
                                            )}
                                        </div>
                                        <span className="text-sm font-semibold text-ink-600 shrink-0">
                                            ${item.line_total.toFixed(2)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <div className="p-5 border-t border-ink-200 space-y-1.5">
                                <div className="flex justify-between text-sm">
                                    <span className="text-ink-500">Subtotal</span>
                                    <span className="text-ink-700">${order.subtotal.toFixed(2)}</span>
                                </div>
                                {order.delivery_fee > 0 && (
                                    <div className="flex justify-between text-sm">
                                        <span className="text-ink-500">Delivery</span>
                                        <span className="text-ink-700">${order.delivery_fee.toFixed(2)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-sm">
                                    <span className="text-ink-500">Tax</span>
                                    <span className="text-ink-700">${order.tax.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between pt-2 border-t border-ink-200">
                                    <span className="font-bold text-ink-900">Total</span>
                                    <span className="font-bold text-scorch-600">${order.total.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>

                        <div className="card overflow-hidden">
                            <div className="p-5 border-b border-ink-200">
                                <h3 className="font-bold text-ink-900">Order Details</h3>
                            </div>
                            <div className="p-5 space-y-4">
                                <div className="flex items-center gap-3">
                                    {order.order_type === 'delivery' ? (
                                        <Truck className="h-5 w-5 text-scorch-500" />
                                    ) : (
                                        <Store className="h-5 w-5 text-scorch-500" />
                                    )}
                                    <div>
                                        <p className="text-xs text-ink-400 uppercase tracking-wider">Order Type</p>
                                        <p className="text-sm font-semibold text-ink-900 capitalize">{order.order_type}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Mail className="h-5 w-5 text-scorch-500" />
                                    <div>
                                        <p className="text-xs text-ink-400 uppercase tracking-wider">Contact</p>
                                        <p className="text-sm font-semibold text-ink-900">{order.customer_name}</p>
                                        <p className="text-xs text-ink-500">{order.customer_email}</p>
                                        {order.customer_phone && <p className="text-xs text-ink-500">{order.customer_phone}</p>}
                                    </div>
                                </div>
                                {order.delivery_address && (
                                    <div className="flex items-center gap-3">
                                        <MapPin className="h-5 w-5 text-scorch-500" />
                                        <div>
                                            <p className="text-xs text-ink-400 uppercase tracking-wider">Delivery To</p>
                                            <p className="text-sm font-semibold text-ink-900">{order.delivery_address}</p>
                                        </div>
                                    </div>
                                )}
                                <div className="flex items-center gap-3">
                                    <Clock className="h-5 w-5 text-scorch-500" />
                                    <div>
                                        <p className="text-xs text-ink-400 uppercase tracking-wider">Placed At</p>
                                        <p className="text-sm font-semibold text-ink-900">
                                            {new Date(order.created_at).toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                                {order.notes && (
                                    <div className="rounded-2xl bg-ink-50 border border-ink-200 p-3">
                                        <p className="text-xs text-ink-400 uppercase tracking-wider mb-1">Notes</p>
                                        <p className="text-sm text-ink-600">{order.notes}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}