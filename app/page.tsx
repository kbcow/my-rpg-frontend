'use client';

import { useEffect, useState } from 'react';

type Holding = {
    id: number;
    symbol: string;
    action: string;
    quantity: number;
    price: number;
    trade_date: string;
};

export default function Home() {
    const [holdings, setHoldings] = useState<Holding[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const base = process.env.NEXT_PUBLIC_API_BASE_URL;
        fetch(`${base}/holdings`)
            .then((res) => res.json())
            .then((data) => setHoldings(data))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>불러오는 중...</p>;
    console.log('API BASE URL:', process.env.NEXT_PUBLIC_API_BASE_URL);
    return (
        <main style={{ padding: 24 }}>
            <h1>📊 보유 종목 목록</h1>
            <ul>
                {holdings.map((h) => (
                    <li key={h.id}>
                        {h.symbol} ({h.action}) - {h.quantity}주 × ${h.price} = 💰 {h.quantity * Number(h.price)}
                    </li>
                ))}
            </ul>
        </main>
    );
}
