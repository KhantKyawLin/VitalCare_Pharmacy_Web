import { mockSiteSettings, mockCategories, mockHealthTips, mockProducts } from '../data/mockData';

export const mockFaqs = [
    {
        id: 1,
        question: "Are all medications at VitalCare Pharmacy authentic?",
        answer: "Yes, 100%. All medicines in our inventory are directly sourced from licensed pharmaceutical distributors and manufacturers, complying with full FDA regulatory standards."
    },
    {
        id: 2,
        question: "How do prescription-only medications work?",
        answer: "For medications labeled 'Requires Prescription', our checkout system prompts you to take or upload a photo of your valid doctor's prescription. Our licensed pharmacists verify it before dispatch."
    },
    {
        id: 3,
        question: "What are your delivery hours and delivery areas?",
        answer: "We offer same-day express delivery across major metropolitan zones for orders placed before 3:00 PM. Standard delivery arrives within 24 to 48 hours."
    },
    {
        id: 4,
        question: "How does the Chronic Medication Refill reminder work?",
        answer: "For long-term prescriptions (such as blood pressure, diabetes, or cholesterol medications), you can enable recurring refills. We notify you before your supply runs low so you never miss a dose."
    },
    {
        id: 5,
        question: "What should I do if I experience unexpected side effects?",
        answer: "Stop taking the medicine immediately and consult your physician or emergency healthcare services. You can also reach our pharmacy helpline for guidance."
    }
];


export const mockDemoUsers = {
    'admin@vitalcare.com': {
        id: 1,
        name: 'System Admin',
        email: 'admin@vitalcare.com',
        role: 'admin',
        role_id: 1,
        gender: 'male',
        phone: '09123456789',
        address: 'Pharmacy Headquarters',
        profile: null,
        permissions: [
            'dashboard.view', 'products.crud', 'categories.crud', 'units.crud',
            'orders.manage', 'promotions.crud', 'inventory.manage', 'users.view',
            'users.delete', 'staff.manage', 'password.reset', 'health_tips.crud',
            'site_settings.manage', 'search.use', 'feedback.create', 'cart.use',
            'wishlist.use', 'orders.own', 'contact.submit', 'activity_logs.view'
        ]
    },
    'customer@vitalcare.com': {
        id: 2,
        name: 'John Customer',
        email: 'customer@vitalcare.com',
        role: 'user',
        role_id: 4,
        gender: 'male',
        phone: '09777777777',
        address: '123 Health Street, Wellness City',
        profile: null,
        permissions: ['search.use', 'feedback.create', 'cart.use', 'wishlist.use', 'orders.own', 'contact.submit']
    },
    'pharmacist@vitalcare.com': {
        id: 3,
        name: 'Dr. Phil Pharmacist',
        email: 'pharmacist@vitalcare.com',
        role: 'pharmacist',
        role_id: 3,
        gender: 'male',
        phone: '09888888888',
        address: 'Wellness Plaza, Suite 402',
        profile: null,
        permissions: [
            'dashboard.view', 'products.crud', 'categories.crud', 'units.crud',
            'inventory.manage', 'health_tips.crud', 'promotions.crud', 'orders.manage'
        ]
    },
    'staff@vitalcare.com': {
        id: 4,
        name: 'Sarah Staff',
        email: 'staff@vitalcare.com',
        role: 'staff',
        role_id: 2,
        gender: 'female',
        phone: '09555555555',
        address: 'Staff Quarters, Vital Care',
        profile: null,
        permissions: ['products.crud', 'categories.crud', 'units.crud', 'orders.manage', 'inventory.manage']
    }
};

export const mockCustomerOrders = [
    {
        id: 101,
        receipt_number: 'REC-2026-001',
        status: 'completed',
        payment_status: 'paid',
        payment_method: 'kpay',
        total_amount: '24500.00',
        delivery_address: '123 Health Street, Wellness City',
        delivery_phone: '09777777777',
        created_at: '2026-11-04T10:30:00.000000Z',
        user: {
            name: 'John Customer',
            email: 'customer@vitalcare.com',
            phone: '09777777777',
            address: '123 Health Street, Wellness City'
        },
        order_products: [
            {
                id: 1,
                quantity: 5,
                price: '1200.00',
                product: {
                    id: 1,
                    name: 'Biogesic 500mg (10 Tablets)',
                    primary_image_url: 'http://127.0.0.1:8000/storage/products/prod_1_biogesic_1.jpg'
                }
            },
            {
                id: 2,
                quantity: 2,
                price: '9250.00',
                product: {
                    id: 28,
                    name: 'Enervon C (30 Tablets)',
                    primary_image_url: 'http://127.0.0.1:8000/storage/products/prod_28_enervon_c.jpg'
                }
            }
        ]
    },
    {
        id: 102,
        receipt_number: 'REC-2026-002',
        status: 'processing',
        payment_status: 'paid',
        payment_method: 'wavepay',
        total_amount: '18000.00',
        delivery_address: '123 Health Street, Wellness City',
        delivery_phone: '09777777777',
        created_at: '2026-11-05T14:15:00.000000Z',
        user: {
            name: 'John Customer',
            email: 'customer@vitalcare.com',
            phone: '09777777777',
            address: '123 Health Street, Wellness City'
        },
        order_products: [
            {
                id: 3,
                quantity: 2,
                price: '9000.00',
                product: {
                    id: 4,
                    name: 'Alaxan FR Capsule (10s)',
                    primary_image_url: 'http://127.0.0.1:8000/storage/products/prod_4_alaxan_1.jpg'
                }
            }
        ]
    }
];

export const mockDashboardData = {
    today_sales: 185000,
    yesterday_sales: 162000,
    sales_change: 14.2,
    today_profit: 45000,
    profit_change: 8.5,
    new_orders: 12,
    low_stock: 4,
    expiring_soon: 2,
    pending_password_resets: 0,
    recent_orders: [
        {
            id: 101,
            receipt_number: 'REC-2026-001',
            total_amount: '24500.00',
            status: 'completed',
            payment_status: 'paid',
            created_at: new Date().toISOString(),
            user: { name: 'John Customer', email: 'customer@vitalcare.com' }
        },
        {
            id: 102,
            receipt_number: 'REC-2026-002',
            total_amount: '18000.00',
            status: 'processing',
            payment_status: 'paid',
            created_at: new Date(Date.now() - 3600000).toISOString(),
            user: { name: 'Aung Kyaw', email: 'aung@gmail.com' }
        },
        {
            id: 103,
            receipt_number: 'REC-2026-003',
            total_amount: '32000.00',
            status: 'completed',
            payment_status: 'paid',
            created_at: new Date(Date.now() - 7200000).toISOString(),
            user: { name: 'Thida Swe', email: 'thida@gmail.com' }
        }
    ],
    recent_activity: [
        {
            id: 1,
            action: 'login',
            model: 'User',
            description: 'User logged in: System Admin (admin)',
            created_at: new Date().toISOString(),
            user: { name: 'System Admin' }
        },
        {
            id: 2,
            action: 'created',
            model: 'Order',
            description: 'New prescription order placed',
            created_at: new Date(Date.now() - 1800000).toISOString(),
            user: { name: 'John Customer' }
        }
    ],
    total_products: 62,
    health_tips_count: 8,
    published_tips: 8,
    sales_trend: [
        { day: 'Mon', amount: 140000 },
        { day: 'Tue', amount: 180000 },
        { day: 'Wed', amount: 165000 },
        { day: 'Thu', amount: 210000 },
        { day: 'Fri', amount: 195000 },
        { day: 'Sat', amount: 250000 },
        { day: 'Sun', amount: 220000 }
    ],
    monthly_trend: [
        { month: 'Jun', amount: 3200000 },
        { month: 'Jul', amount: 3800000 },
        { month: 'Aug', amount: 4100000 },
        { month: 'Sep', amount: 4500000 },
        { month: 'Oct', amount: 4800000 },
        { month: 'Nov', amount: 5200000 }
    ],
    top_products: [
        { product: { name: 'Biogesic 500mg' }, total_revenue: 125000, total_qty: 250 },
        { product: { name: 'Alaxan FR' }, total_revenue: 98000, total_qty: 140 },
        { product: { name: 'Enervon C' }, total_revenue: 85000, total_qty: 95 },
        { product: { name: 'Decolgen Forte' }, total_revenue: 64000, total_qty: 160 },
        { product: { name: 'Appeton Lysine Syrup' }, total_revenue: 52000, total_qty: 28 }
    ],
    category_distribution: [
        { name: 'Pain Relief & Fever', count: 10 },
        { name: 'Cough, Cold & Flu', count: 11 },
        { name: 'Vitamins & Supplements', count: 14 },
        { name: 'Medical Supplies', count: 8 },
        { name: 'Digestive Health', count: 6 },
        { name: 'First Aid & Antiseptics', count: 7 }
    ]
};

function parseRequestBody(data) {
    if (!data) return {};
    if (typeof data === 'object') {
        if (typeof FormData !== 'undefined' && data instanceof FormData) {
            const obj = {};
            data.forEach((val, key) => { obj[key] = val; });
            return obj;
        }
        return data;
    }
    if (typeof data === 'string') {
        try {
            return JSON.parse(data);
        } catch (e) {
            return {};
        }
    }
    return {};
}

function getAuthenticatedUser(config) {
    if (typeof localStorage !== 'undefined') {
        const raw = localStorage.getItem('vitalcare_mock_user');
        if (raw) {
            try { return JSON.parse(raw); } catch (e) {}
        }
    }
    const token = (config?.headers?.Authorization || (typeof localStorage !== 'undefined' ? localStorage.getItem('token') : '')) || '';
    if (token.includes('admin')) return mockDemoUsers['admin@vitalcare.com'];
    if (token.includes('pharmacist')) return mockDemoUsers['pharmacist@vitalcare.com'];
    if (token.includes('staff')) return mockDemoUsers['staff@vitalcare.com'];
    return mockDemoUsers['customer@vitalcare.com'];
}

// Stateful in-memory collections for interactive Admin Demo View
const demoUnitsState = (() => {
    const unitMap = new Map();
    mockProducts.forEach(p => {
        if (p.unit && p.unit.id) {
            const existing = unitMap.get(p.unit.id);
            if (existing) {
                existing.products_count += 1;
            } else {
                unitMap.set(p.unit.id, {
                    id: p.unit.id,
                    name: p.unit.name,
                    products_count: 1,
                    created_at: p.unit.created_at || '2026-09-16T09:36:00.000000Z'
                });
            }
        }
    });
    if (unitMap.size === 0) {
        return [
            { id: 1, name: 'Tablet', products_count: 28, created_at: '2026-09-16T09:36:00.000000Z' },
            { id: 2, name: 'Capsule', products_count: 14, created_at: '2026-09-16T09:36:00.000000Z' },
            { id: 3, name: 'Syrup / Bottle', products_count: 8, created_at: '2026-09-16T09:36:00.000000Z' },
            { id: 4, name: 'Strip', products_count: 6, created_at: '2026-09-16T09:36:00.000000Z' },
            { id: 5, name: 'Box', products_count: 4, created_at: '2026-09-16T09:36:00.000000Z' },
            { id: 6, name: 'Piece', products_count: 2, created_at: '2026-09-16T09:36:00.000000Z' }
        ];
    }
    return Array.from(unitMap.values()).sort((a, b) => a.id - b.id);
})();

const demoCategoriesState = mockCategories.map(c => ({
    ...c,
    products_count: c.products_count ?? mockProducts.filter(p => p.category_id === c.id).length,
    created_at: c.created_at || '2026-09-16T09:36:00.000000Z'
}));

const demoSuppliersState = [
    { id: 1, name: 'Mega Lifesciences Ltd.', contact_person: 'Mr. Vivek', phone: '09444444444', email: 'sales@megalife.com', address: 'No. 45 Kabar Aye Pagoda Rd, Yangon', products_count: 24, purchases_count: 14 },
    { id: 2, name: 'United Pharma Co.', contact_person: 'Dr. Win Htut', phone: '09333333333', email: 'info@unitedpharma.com', address: '78th Street, Chanayethazan, Mandalay', products_count: 20, purchases_count: 11 },
    { id: 3, name: 'Pacific Medical Supplies', contact_person: 'Daw Su Myat', phone: '09222222222', email: 'orders@pacificmed.com', address: 'Pyay Road, Kamayut, Yangon', products_count: 18, purchases_count: 9 }
];

const demoPromotionsState = [
    {
        id: 1,
        title: 'Seasonal Health Discount',
        description: '15% off essential fever & cold relief medicines',
        type: 'percentage',
        promotion_scope: 'item',
        discount_value: 15,
        min_qty_requirement: 1,
        min_order_value: 0,
        start_date: '2026-11-01',
        end_date: '2027-03-31',
        is_active: 1,
        products: mockProducts.slice(0, 4)
    },
    {
        id: 2,
        title: 'Family Wellness Bundle Offer',
        description: '500 Ks instant discount on daily multivitamins',
        type: 'fixed_amount',
        promotion_scope: 'order',
        discount_value: 500,
        min_qty_requirement: 1,
        min_order_value: 10000,
        start_date: '2026-11-01',
        end_date: '2027-03-31',
        is_active: 1,
        products: mockProducts.slice(4, 8)
    }
];

const demoFaqsState = mockFaqs.map(f => ({ ...f, is_published: 1, created_at: '2026-10-01T10:00:00.000000Z' }));

const demoMessagesState = [
    {
        id: 1,
        name: 'Daw Khin Myint',
        email: 'khinmyint@gmail.com',
        subject: 'Medication Inquiry',
        order_id: null,
        message: 'Do you have Biogesic in 100 tablet boxes available for same-day delivery in Yangon?',
        status: 'read',
        created_at: '2026-11-08T09:30:00.000000Z'
    },
    {
        id: 2,
        name: 'U Kyaw Zin',
        email: 'kyawzin.mm@gmail.com',
        subject: 'Prescription Verification',
        order_id: '102',
        message: 'I uploaded my doctor prescription this morning. Kindly let me know once the pharmacist approves it.',
        status: 'replied',
        created_at: '2026-11-09T14:15:00.000000Z'
    }
];

const demoExternalTransactionsState = [
    {
        id: 1,
        type: 'expense',
        category: 'Utilities & Cold Chain',
        title: 'Pharmacy Electricity & Vaccine Refrigerator Power',
        amount: '85000.00',
        transaction_date: '2026-11-03',
        reference_number: 'EXP-2026-1101',
        notes: 'Monthly power bill for main branch'
    },
    {
        id: 2,
        type: 'income',
        category: 'Consultation & Services',
        title: 'Blood Pressure & Glucose Screening Fees',
        amount: '45000.00',
        transaction_date: '2026-11-05',
        reference_number: 'INC-2026-1102',
        notes: 'Walk-in clinical checkup counter'
    }
];

function hydrateAdminProduct(p, idx = 0) {
    const salePrice = parseFloat(p.price || 1500);
    const purchasePrice = Math.round(salePrice * 0.72);
    const supplier = demoSuppliersState[idx % demoSuppliersState.length];
    const baseMovement = p.latest_movement || {
        id: p.id,
        product_id: p.id,
        instock_quantity: 85,
        manufactured_date: '2026-06-01T00:00:00.000000Z',
        expired_date: '2028-06-01T00:00:00.000000Z',
        movement_type: 'current',
        batch_number: `VC-${String(p.id).padStart(4, '0')}A`
    };
    const hydratedMovement = {
        ...baseMovement,
        purchase_price: baseMovement.purchase_price || purchasePrice,
        sale_price: baseMovement.sale_price || salePrice,
        purchase_product: {
            purchase: {
                supplier: { id: supplier.id, name: supplier.name }
            }
        }
    };
    return {
        ...p,
        movements: p.movements && p.movements.length > 0 ? p.movements : [hydratedMovement],
        latest_movement: hydratedMovement
    };
}

export function handleMockRequest(config) {
    if (!config || !config.url) return null;

    const method = (config.method || 'get').toLowerCase();
    let path = config.url
        .replace(/^https?:\/\/[^\/]+/, '') // strip domain
        .replace(/^\/api/, '');            // strip leading /api

    // Strip query parameters and trailing slash for path matching
    const [rawCleanPath, queryString] = path.split('?');
    const cleanPath = rawCleanPath.replace(/\/+$/, '') || '/';
    const queryObj = queryString ? Object.fromEntries(new URLSearchParams(queryString)) : {};
    const params = { ...queryObj, ...(config.params || {}) };

    // 1. Site Settings
    if (cleanPath === '/site-settings') {
        return { data: mockSiteSettings, status: 200, statusText: 'OK', config, headers: {} };
    }

    // 2. Categories
    if (cleanPath === '/categories') {
        return { data: mockCategories, status: 200, statusText: 'OK', config, headers: {} };
    }

    // 3. Top Sellers
    if (cleanPath === '/products/top-sellers') {
        const top = mockProducts.slice(0, 10);
        return { data: top, status: 200, statusText: 'OK', config, headers: {} };
    }

    // 4. Special Offers
    if (cleanPath === '/products/special-offers') {
        // Return 6 items with sample promotions
        const offers = mockProducts.slice(4, 10).map((p, idx) => ({
            ...p,
            promotions: [
                {
                    id: idx + 1,
                    type: idx % 2 === 0 ? 'percentage' : 'fixed_amount',
                    discount_value: idx % 2 === 0 ? 15 : 500,
                    name: 'Seasonal Health Discount'
                }
            ]
        }));
        return { data: offers, status: 200, statusText: 'OK', config, headers: {} };
    }

    // 5. Single Product Detail: /products/:id
    const productDetailMatch = cleanPath.match(/^\/products\/(\d+)$/);
    if (productDetailMatch) {
        const id = parseInt(productDetailMatch[1], 10);
        const product = mockProducts.find(p => p.id === id) || mockProducts[0];
        const related = mockProducts
            .filter(p => p.category_id === product.category_id && p.id !== product.id)
            .slice(0, 5);
        return {
            data: { product, related },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 6. Products Catalog Listing: /products
    if (cleanPath === '/products') {
        let filtered = [...mockProducts];

        const catId = params.category_id || (queryString && new URLSearchParams(queryString).get('category_id'));
        if (catId) {
            filtered = filtered.filter(p => p.category_id === parseInt(catId, 10));
        }

        const search = params.search || (queryString && new URLSearchParams(queryString).get('search'));
        if (search && search.trim()) {
            const query = search.trim().toLowerCase();
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(query) ||
                (p.description && p.description.toLowerCase().includes(query)) ||
                (p.category?.name && p.category.name.toLowerCase().includes(query))
            );
        }

        const type = params.type || (queryString && new URLSearchParams(queryString).get('type'));
        if (type === 'promotions') {
            filtered = filtered.filter((_, idx) => idx % 4 === 0);
        }

        const page = parseInt(params.page || (queryString && new URLSearchParams(queryString).get('page')) || 1, 10);
        const perPage = 12;
        const total = filtered.length;
        const lastPage = Math.max(1, Math.ceil(total / perPage));
        const start = (page - 1) * perPage;
        const pageItems = filtered.slice(start, start + perPage);

        return {
            data: {
                data: pageItems,
                current_page: page,
                last_page: lastPage,
                total: total,
                per_page: perPage
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 7. Single Health Tip Detail & Feedback: /health-tips/:id, /health-tips/:id/feedback
    const tipFeedbackMatch = cleanPath.match(/^\/health-tips\/(\d+)\/feedback$/);
    if (tipFeedbackMatch && method === 'post') {
        const id = parseInt(tipFeedbackMatch[1], 10);
        const tip = mockHealthTips.find(t => t.id === id) || mockHealthTips[0];
        const body = parseRequestBody(config.data);
        const currentUser = getAuthenticatedUser(config);
        if (!Array.isArray(tip.feedbacks)) {
            tip.feedbacks = [];
        }
        const newFb = {
            id: Date.now(),
            health_tip_id: tip.id,
            rating: Number(body.rating || 5),
            comments: body.comments || '',
            created_at: new Date().toISOString(),
            user: { id: currentUser?.id || 2, name: currentUser?.name || 'John Customer' }
        };
        tip.feedbacks.unshift(newFb);
        return { data: { message: 'Feedback submitted', feedback: newFb }, status: 201, statusText: 'Created', config, headers: {} };
    }

    const tipDetailMatch = cleanPath.match(/^\/health-tips\/(\d+)$/);
    if (tipDetailMatch) {
        const id = parseInt(tipDetailMatch[1], 10);
        const tip = mockHealthTips.find(t => t.id === id) || mockHealthTips[0];
        if (!Array.isArray(tip.feedbacks)) {
            tip.feedbacks = [
                {
                    id: 1,
                    health_tip_id: tip.id,
                    rating: 5,
                    comments: 'Very clear and practical advice from the VitalCare pharmacist team!',
                    created_at: '2026-11-08T11:20:00.000000Z',
                    user: { id: 2, name: 'John Customer' }
                },
                {
                    id: 2,
                    health_tip_id: tip.id,
                    rating: 5,
                    comments: 'Helpful dosage and safety reminders. Thank you!',
                    created_at: '2026-11-09T09:15:00.000000Z',
                    user: { id: 99, name: 'Thida Swe' }
                }
            ];
        }
        const related = mockHealthTips.filter(t => t.id !== tip.id).slice(0, 3);
        const popular = mockHealthTips.slice(0, 3);
        return {
            data: { tip, related, popular },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 8. Health Tips Listing: /health-tips
    if (cleanPath === '/health-tips') {
        return { data: mockHealthTips, status: 200, statusText: 'OK', config, headers: {} };
    }

    // 9. FAQs: /faqs
    if (cleanPath === '/faqs') {
        return { data: mockFaqs, status: 200, statusText: 'OK', config, headers: {} };
    }

    // 10. Cart: /auth/cart
    if (cleanPath === '/auth/cart') {
        return {
            data: { items: [], total: 0, subtotal: 0 },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 11. Wishlist: /auth/wishlist
    if (cleanPath === '/auth/wishlist') {
        return { data: [], status: 200, statusText: 'OK', config, headers: {} };
    }

    // 12. Global Autocomplete Search: /search?q=...
    if (cleanPath === '/search') {
        const query = (params.q || (queryString && new URLSearchParams(queryString).get('q')) || '').trim().toLowerCase();
        if (query.length < 2) {
            return { data: [], status: 200, statusText: 'OK', config, headers: {} };
        }

        // Match products (name, description, category)
        const matchedProducts = mockProducts.filter(p =>
            p.name.toLowerCase().includes(query) ||
            (p.description && p.description.toLowerCase().includes(query)) ||
            (p.category?.name && p.category.name.toLowerCase().includes(query))
        ).slice(0, 6).map(p => {
            const imgPath = p.pictures?.[0]?.image_path;
            const imgUrl = imgPath ? `/storage/${imgPath.replace(/^\//, '')}` : (p.image || null);
            return {
                id: p.id,
                type: 'product',
                name: p.name,
                description: (p.description || '').replace(/<[^>]*>?/gm, '').substring(0, 60) + '...',
                image: imgUrl,
                category: p.category?.name || 'Medicines',
                url: `/products/${p.id}`
            };
        });

        // Match health tips (title, content)
        const matchedTips = mockHealthTips.filter(t =>
            t.title.toLowerCase().includes(query) ||
            (t.content && t.content.toLowerCase().includes(query))
        ).slice(0, 4).map(t => {
            const tipImg = t.image_path ? (t.image_path.startsWith('http') ? t.image_path : `/storage/${t.image_path.replace(/^\//, '')}`) : null;
            return {
                id: t.id,
                type: 'healthtip',
                name: t.title,
                description: (t.content || '').replace(/<[^>]*>?/gm, '').substring(0, 60) + '...',
                image: tipImg,
                category: 'Health & Wellness',
                url: `/health-tips/${t.id}`
            };
        });

        return {
            data: [...matchedProducts, ...matchedTips],
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 13. Contact Submission: /contact
    if (cleanPath === '/contact') {
        return {
            data: { success: true, message: 'Thank you! Your message has been received.' },
            status: 201,
            statusText: 'Created',
            config,
            headers: {}
        };
    }

    // 14. Forgot Password: /auth/forgot-password
    if (cleanPath === '/auth/forgot-password') {
        return {
            data: { message: 'The admin will process your request and send you a new password via email.' },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 15. Force Password Change: /auth/force-change-password
    if (cleanPath === '/auth/force-change-password') {
        return {
            data: { message: 'Password updated successfully.' },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 16. Admin Alerts: /admin/notifications/alerts
    if (cleanPath === '/admin/notifications/alerts') {
        return {
            data: { alerts: [], count: 0 },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }


    // 17. Authentication: POST /auth/login
    if (cleanPath === '/auth/login') {
        const body = parseRequestBody(config.data);
        const email = (body.email || '').trim().toLowerCase();
        const password = body.password || '';

        let user = mockDemoUsers[email];
        if (!user && email.includes('@')) {
            user = {
                id: 99,
                name: email.split('@')[0],
                email: email,
                role: 'user',
                role_id: 4,
                gender: 'male',
                phone: '09777777777',
                address: '123 Health Street',
                profile: null,
                permissions: ['search.use', 'feedback.create', 'cart.use', 'wishlist.use', 'orders.own', 'contact.submit']
            };
        }

        if (!user) {
            return {
                data: {
                    error: 'Unauthorized',
                    message: 'User account not found. Please use demo account: admin@vitalcare.com or customer@vitalcare.com.'
                },
                status: 401,
                statusText: 'Unauthorized',
                config,
                headers: {}
            };
        }

        // Allow 'password123' or any 6+ length password for demo convenience
        if (password !== 'password123' && password.length < 6) {
            return {
                data: {
                    error: 'Unauthorized',
                    message: 'Invalid credentials. Please use "password123" for demo accounts.'
                },
                status: 401,
                statusText: 'Unauthorized',
                config,
                headers: {}
            };
        }

        if (typeof localStorage !== 'undefined') {
            localStorage.setItem('vitalcare_mock_user', JSON.stringify(user));
        }

        return {
            data: {
                access_token: 'mock-jwt-showcase-token-' + user.role,
                token_type: 'bearer',
                expires_in: 86400,
                user: user
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 18. Authentication: GET /auth/me
    if (cleanPath === '/auth/me') {
        const currentUser = getAuthenticatedUser(config);
        return {
            data: currentUser,
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 19. Authentication: POST /auth/logout
    if (cleanPath === '/auth/logout') {
        if (typeof localStorage !== 'undefined') {
            localStorage.removeItem('vitalcare_mock_user');
        }
        return {
            data: { message: 'Successfully logged out' },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 20. Authentication: POST /auth/register
    if (cleanPath === '/auth/register') {
        const body = parseRequestBody(config.data);
        const newUser = {
            id: Date.now(),
            name: body.name || 'New Customer',
            email: (body.email || '').trim().toLowerCase() || 'customer@vitalcare.com',
            role: 'user',
            role_id: 4,
            gender: body.gender || 'male',
            phone: body.phone || '09777777777',
            address: body.address || 'Demo Address',
            profile: null,
            permissions: ['search.use', 'feedback.create', 'cart.use', 'wishlist.use', 'orders.own', 'contact.submit']
        };
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem('vitalcare_mock_user', JSON.stringify(newUser));
        }
        return {
            data: {
                access_token: 'mock-jwt-showcase-token-user',
                token_type: 'bearer',
                expires_in: 86400,
                user: newUser
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 21. Profile Update: POST /auth/profile or PUT /auth/profile
    if (cleanPath === '/auth/profile') {
        const body = parseRequestBody(config.data);
        const current = getAuthenticatedUser(config);
        const updated = {
            ...current,
            name: body.name || current.name,
            phone: body.phone || current.phone,
            address: body.address || current.address,
            gender: body.gender || current.gender
        };
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem('vitalcare_mock_user', JSON.stringify(updated));
        }
        return {
            data: {
                status: 'success',
                message: 'Profile updated successfully',
                user: updated
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 22. Customer Orders: /auth/orders
    if (cleanPath === '/auth/orders') {
        return {
            data: mockCustomerOrders,
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 23. Customer Single Order: /auth/orders/:id
    const customerOrderMatch = cleanPath.match(/^\/auth\/orders\/(\d+)$/);
    if (customerOrderMatch) {
        const orderId = parseInt(customerOrderMatch[1], 10);
        const order = mockCustomerOrders.find(o => o.id === orderId) || mockCustomerOrders[0];
        return {
            data: order,
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 24. Customer Reorder: /auth/orders/:id/reorder
    if (cleanPath.match(/^\/auth\/orders\/(\d+)\/reorder$/)) {
        return {
            data: { success: true, message: 'Items re-added to cart successfully.' },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 25. Refill Reminders: /refill-reminders
    if (cleanPath === '/refill-reminders') {
        return {
            data: { data: [] },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 26. Admin Dashboard: /admin/dashboard
    if (cleanPath === '/admin/dashboard') {
        return {
            data: mockDashboardData,
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 27. Admin Users & Staff: /admin/users, /admin/staff, /admin/users/:id
    if (cleanPath === '/admin/users' || cleanPath === '/admin/staff') {
        if (method === 'post') {
            const body = parseRequestBody(config.data);
            const email = (body.email || `staff${Date.now()}@vitalcare.com`).toLowerCase();
            const created = {
                id: Object.keys(mockDemoUsers).length + 10,
                name: body.name || 'New Staff Member',
                email,
                role: body.role || 'staff',
                gender: body.gender || 'male',
                phone: body.phone || '09777000111',
                address: body.address || 'Yangon',
                created_at: new Date().toISOString()
            };
            mockDemoUsers[email] = created;
            return { data: { message: 'Staff account created', user: created }, status: 201, statusText: 'Created', config, headers: {} };
        }

        let usersArr = Object.values(mockDemoUsers).map(u => ({
            ...u,
            created_at: u.created_at || '2026-09-16T09:36:00.000000Z'
        }));
        if (params.role && params.role !== 'all') {
            usersArr = usersArr.filter(u => u.role === params.role);
        }
        if (params.search && String(params.search).trim()) {
            const q = String(params.search).trim().toLowerCase();
            usersArr = usersArr.filter(u =>
                u.name.toLowerCase().includes(q) ||
                u.email.toLowerCase().includes(q) ||
                (u.phone && u.phone.includes(q))
            );
        }
        return {
            data: {
                data: usersArr,
                current_page: 1,
                last_page: 1,
                total: usersArr.length,
                per_page: 10
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    if (cleanPath.match(/^\/admin\/users\/(\d+)(\/reset-password)?$/)) {
        return {
            data: { message: 'User operation completed successfully.', temporary_password: 'password123' },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 28. Admin Orders: /admin/orders, /admin/orders/:id, /admin/orders/:id/prescription
    if (cleanPath === '/admin/orders') {
        let list = [...mockCustomerOrders];
        if (params.status && params.status !== 'all') {
            list = list.filter(o => o.status === params.status);
        }
        if (params.prescription_status === 'pending') {
            list = [];
        }
        return {
            data: {
                data: list,
                total: list.length,
                current_page: 1,
                last_page: 1
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    const adminOrderMatch = cleanPath.match(/^\/admin\/orders\/(\d+)(\/prescription)?$/);
    if (adminOrderMatch) {
        const orderId = parseInt(adminOrderMatch[1], 10);
        const found = mockCustomerOrders.find(o => o.id === orderId) || mockCustomerOrders[0];
        if (method === 'put' || method === 'patch') {
            const body = parseRequestBody(config.data);
            Object.assign(found, body);
            return { data: { message: 'Order updated', order: found }, status: 200, statusText: 'OK', config, headers: {} };
        }
        if (method === 'delete') {
            return { data: { message: 'Order deleted' }, status: 200, statusText: 'OK', config, headers: {} };
        }
        return { data: found, status: 200, statusText: 'OK', config, headers: {} };
    }

    // 29. Admin Activity Logs: /admin/activity-logs, /admin/activity-logs/filters, /admin/logs
    if (cleanPath === '/admin/activity-logs/filters') {
        return {
            data: {
                users: Object.values(mockDemoUsers).map(u => ({ id: u.id, name: u.name, role: u.role })),
                actions: ['login', 'created', 'updated', 'deleted']
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    if (cleanPath === '/admin/activity-logs' || cleanPath === '/admin/logs' || cleanPath === '/admin/activity-logs/cleanup') {
        if (method === 'delete') {
            return { data: { message: 'Old logs cleaned up', deleted_count: 0 }, status: 200, statusText: 'OK', config, headers: {} };
        }
        const sampleLogs = [
            {
                id: 1,
                user_id: 1,
                action: 'login',
                model_type: 'User',
                model_id: 1,
                description: 'User logged in: System Admin (admin)',
                ip_address: '127.0.0.1',
                created_at: new Date().toISOString(),
                user: { id: 1, name: 'System Admin', role: 'admin' }
            },
            {
                id: 2,
                user_id: 3,
                action: 'updated',
                model_type: 'Product',
                model_id: 1,
                description: 'Verified stock batch VC-0001A for Biogesic 500mg Tablets',
                ip_address: '127.0.0.1',
                created_at: new Date(Date.now() - 1800000).toISOString(),
                user: { id: 3, name: 'Dr. Phil Pharmacist', role: 'pharmacist' }
            },
            {
                id: 3,
                user_id: 2,
                action: 'created',
                model_type: 'Order',
                model_id: 101,
                description: 'Customer placed order REC-2026-001 (24,500 Ks)',
                ip_address: '127.0.0.1',
                created_at: new Date(Date.now() - 7200000).toISOString(),
                user: { id: 2, name: 'John Customer', role: 'user' }
            }
        ];
        return {
            data: {
                data: sampleLogs,
                current_page: 1,
                last_page: 1,
                total: sampleLogs.length,
                from: 1,
                to: sampleLogs.length
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 30. Admin Contact Messages: /admin/contact-messages, /admin/messages
    if (cleanPath === '/admin/contact-messages' || cleanPath === '/admin/messages') {
        return {
            data: demoMessagesState,
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    const msgMatch = cleanPath.match(/^\/admin\/contact-messages\/(\d+)$/);
    if (msgMatch) {
        const msgId = parseInt(msgMatch[1], 10);
        const body = parseRequestBody(config.data);
        const found = demoMessagesState.find(m => m.id === msgId);
        if (found && body.status) found.status = body.status;
        return { data: { message: 'Status updated', data: found }, status: 200, statusText: 'OK', config, headers: {} };
    }

    // 31. Admin FAQs: /admin/faqs, /admin/faqs/:id
    if (cleanPath === '/admin/faqs') {
        if (method === 'post') {
            const body = parseRequestBody(config.data);
            const newFaq = {
                id: demoFaqsState.length + 10,
                question: body.question || 'New Question',
                answer: body.answer || 'Answer',
                is_published: body.is_published !== undefined ? body.is_published : 1,
                created_at: new Date().toISOString()
            };
            demoFaqsState.push(newFaq);
            return { data: newFaq, status: 201, statusText: 'Created', config, headers: {} };
        }
        return { data: demoFaqsState, status: 200, statusText: 'OK', config, headers: {} };
    }

    const faqMatch = cleanPath.match(/^\/admin\/faqs\/(\d+)$/);
    if (faqMatch) {
        const faqId = parseInt(faqMatch[1], 10);
        const idx = demoFaqsState.findIndex(f => f.id === faqId);
        if (method === 'delete') {
            if (idx !== -1) demoFaqsState.splice(idx, 1);
            return { data: { message: 'FAQ deleted' }, status: 200, statusText: 'OK', config, headers: {} };
        }
        if (idx !== -1) {
            Object.assign(demoFaqsState[idx], parseRequestBody(config.data));
        }
        return { data: demoFaqsState[idx] || {}, status: 200, statusText: 'OK', config, headers: {} };
    }

    // 32. Admin Units: /admin/units, /admin/units/:id
    if (cleanPath === '/admin/units') {
        if (method === 'post') {
            const body = parseRequestBody(config.data);
            const names = Array.isArray(body.units) ? body.units : (body.name ? [body.name] : []);
            const created = names.map((n, i) => {
                const item = {
                    id: demoUnitsState.length + i + 10,
                    name: n,
                    products_count: 0,
                    created_at: new Date().toISOString()
                };
                demoUnitsState.push(item);
                return item;
            });
            return {
                data: { message: 'Units created', created, skipped: [] },
                status: 201,
                statusText: 'Created',
                config,
                headers: {}
            };
        }

        const sortedByCount = [...demoUnitsState].sort((a, b) => (b.products_count || 0) - (a.products_count || 0));
        const topUnit = sortedByCount[0] || null;
        return {
            data: {
                units: demoUnitsState,
                stats: {
                    total_units: demoUnitsState.length,
                    most_used_unit: topUnit ? { name: topUnit.name, count: topUnit.products_count } : null
                }
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    const unitDetailMatch = cleanPath.match(/^\/admin\/units\/(\d+)$/);
    if (unitDetailMatch) {
        const unitId = parseInt(unitDetailMatch[1], 10);
        const idx = demoUnitsState.findIndex(u => u.id === unitId);
        if (method === 'delete') {
            if (idx !== -1) demoUnitsState.splice(idx, 1);
            return { data: { message: 'Unit deleted' }, status: 200, statusText: 'OK', config, headers: {} };
        }
        if (method === 'put' || method === 'patch') {
            const body = parseRequestBody(config.data);
            if (idx !== -1 && body.name) demoUnitsState[idx].name = body.name;
            return { data: { message: 'Unit updated', unit: demoUnitsState[idx] }, status: 200, statusText: 'OK', config, headers: {} };
        }
    }

    // 33. Admin Categories: /admin/categories, /admin/categories/:id
    if (cleanPath === '/admin/categories') {
        if (method === 'post') {
            const body = parseRequestBody(config.data);
            const names = Array.isArray(body.categories) ? body.categories : (body.name ? [body.name] : []);
            const created = names.map((n, i) => {
                const item = {
                    id: demoCategoriesState.length + i + 20,
                    name: n,
                    products_count: 0,
                    created_at: new Date().toISOString()
                };
                demoCategoriesState.push(item);
                return item;
            });
            return {
                data: { message: 'Categories created', created, skipped: [] },
                status: 201,
                statusText: 'Created',
                config,
                headers: {}
            };
        }

        const totalProds = demoCategoriesState.reduce((sum, c) => sum + (c.products_count || 0), 0);
        const topCat = [...demoCategoriesState].sort((a, b) => (b.products_count || 0) - (a.products_count || 0))[0];
        return {
            data: {
                categories: demoCategoriesState,
                stats: {
                    total_categories: demoCategoriesState.length,
                    active_categories: demoCategoriesState.length,
                    total_products: totalProds,
                    avg_products: demoCategoriesState.length ? Math.round(totalProds / demoCategoriesState.length) : 0,
                    top_category: topCat ? { name: topCat.name, count: topCat.products_count } : null
                }
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    const catDetailMatch = cleanPath.match(/^\/admin\/categories\/(\d+)$/);
    if (catDetailMatch) {
        const catId = parseInt(catDetailMatch[1], 10);
        const idx = demoCategoriesState.findIndex(c => c.id === catId);
        if (method === 'delete') {
            if (idx !== -1) demoCategoriesState.splice(idx, 1);
            return { data: { message: 'Category deleted' }, status: 200, statusText: 'OK', config, headers: {} };
        }
        if (method === 'put' || method === 'patch') {
            const body = parseRequestBody(config.data);
            if (idx !== -1 && body.name) demoCategoriesState[idx].name = body.name;
            return { data: { message: 'Category updated', category: demoCategoriesState[idx] }, status: 200, statusText: 'OK', config, headers: {} };
        }
    }

    // 34. Admin Products & Search: /admin/products, /admin/products/:id, /admin/products-search, /admin/pos/search
    if (cleanPath === '/admin/products-search' || cleanPath === '/admin/pos/search') {
        const q = String(params.q || '').trim().toLowerCase();
        const matches = mockProducts
            .filter(p => !q || p.name.toLowerCase().includes(q) || String(p.id) === q)
            .slice(0, 12)
            .map((p, i) => {
                const hydrated = hydrateAdminProduct(p, i);
                return {
                    ...hydrated,
                    total_stock: hydrated.movements.reduce((s, m) => s + (parseInt(m.instock_quantity) || 0), 0)
                };
            });
        return { data: matches, status: 200, statusText: 'OK', config, headers: {} };
    }

    if (cleanPath === '/admin/pos/checkout') {
        const body = parseRequestBody(config.data);
        const receiptNo = `POS-${Date.now().toString().slice(-6)}`;
        return {
            data: {
                message: 'POS checkout completed',
                order: {
                    id: Date.now(),
                    receipt_number: receiptNo,
                    total_amount: body.total_order_amount || 0,
                    discount_amount: body.discount_amount || 0,
                    payment_method: body.payment_method || 'cash',
                    created_at: new Date().toISOString()
                }
            },
            status: 201,
            statusText: 'Created',
            config,
            headers: {}
        };
    }

    if (cleanPath === '/admin/products') {
        if (method === 'post') {
            return { data: { message: 'Product saved in demo mode' }, status: 201, statusText: 'Created', config, headers: {} };
        }
        let filtered = mockProducts.map((p, idx) => hydrateAdminProduct(p, idx));
        if (params.search && String(params.search).trim()) {
            const q = String(params.search).trim().toLowerCase();
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(q) ||
                (p.category?.name && p.category.name.toLowerCase().includes(q)) ||
                `vc-${String(p.id).padStart(4, '0')}`.includes(q)
            );
        }
        const page = parseInt(params.page || 1, 10);
        const perPage = parseInt(params.per_page || 8, 10);
        const start = (page - 1) * perPage;
        const pageItems = filtered.slice(start, start + perPage);
        return {
            data: {
                data: pageItems,
                current_page: page,
                last_page: Math.max(1, Math.ceil(filtered.length / perPage)),
                total: filtered.length,
                per_page: perPage,
                metrics: {
                    total_products: mockProducts.length,
                    low_stock: 4,
                    low_stock_count: 4,
                    expiring_soon: 2,
                    expiring_count: 2,
                    active_suppliers: demoSuppliersState.length,
                    out_of_stock_count: 0
                }
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    const adminProdMatch = cleanPath.match(/^\/admin\/products\/(\d+)(\/toggle-publish)?$/);
    if (adminProdMatch) {
        const prodId = parseInt(adminProdMatch[1], 10);
        const foundIdx = mockProducts.findIndex(p => p.id === prodId);
        const prod = foundIdx !== -1 ? mockProducts[foundIdx] : mockProducts[0];
        if (adminProdMatch[2] === '/toggle-publish') {
            prod.is_published = prod.is_published ? 0 : 1;
            return { data: { message: 'Visibility updated', is_published: prod.is_published }, status: 200, statusText: 'OK', config, headers: {} };
        }
        if (method === 'delete') {
            return { data: { message: 'Product deleted in demo mode' }, status: 200, statusText: 'OK', config, headers: {} };
        }
        if (method === 'post' || method === 'put') {
            return { data: { message: 'Product updated in demo mode', product: hydrateAdminProduct(prod, foundIdx) }, status: 200, statusText: 'OK', config, headers: {} };
        }
        return { data: hydrateAdminProduct(prod, Math.max(0, foundIdx)), status: 200, statusText: 'OK', config, headers: {} };
    }

    // 35. Admin Health Tips: /admin/health-tips, /admin/health-tips/:id
    if (cleanPath === '/admin/health-tips') {
        if (method === 'post') {
            return { data: { message: 'Health tip created in demo mode' }, status: 201, statusText: 'Created', config, headers: {} };
        }
        let tipsList = [...mockHealthTips];
        if (params.search && String(params.search).trim()) {
            const q = String(params.search).trim().toLowerCase();
            tipsList = tipsList.filter(t => t.title.toLowerCase().includes(q) || (t.content && t.content.toLowerCase().includes(q)));
        }
        return {
            data: {
                data: tipsList,
                current_page: 1,
                last_page: 1,
                total: tipsList.length,
                metrics: {
                    total_tips: mockHealthTips.length,
                    published_tips: mockHealthTips.length,
                    total_feedbacks: 24,
                    avg_rating: 4.8,
                    authors_count: 2
                }
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    const adminTipMatch = cleanPath.match(/^\/admin\/health-tips\/(\d+)(\/toggle-status)?$/);
    if (adminTipMatch) {
        const tipId = parseInt(adminTipMatch[1], 10);
        const tip = mockHealthTips.find(t => t.id === tipId) || mockHealthTips[0];
        if (adminTipMatch[2] === '/toggle-status') {
            tip.is_published = tip.is_published ? 0 : 1;
            return { data: { message: 'Status toggled', is_published: tip.is_published }, status: 200, statusText: 'OK', config, headers: {} };
        }
        if (method === 'delete') {
            return { data: { message: 'Health tip deleted' }, status: 200, statusText: 'OK', config, headers: {} };
        }
        if (method === 'post' || method === 'put') {
            return { data: { message: 'Health tip updated', tip }, status: 200, statusText: 'OK', config, headers: {} };
        }
        if (!Array.isArray(tip.feedbacks)) {
            tip.feedbacks = [
                {
                    id: 1,
                    health_tip_id: tip.id,
                    rating: 5,
                    comments: 'Very clear and practical advice from the VitalCare pharmacist team!',
                    created_at: '2026-11-08T11:20:00.000000Z',
                    user: { id: 2, name: 'John Customer' }
                },
                {
                    id: 2,
                    health_tip_id: tip.id,
                    rating: 5,
                    comments: 'Helpful dosage and safety reminders. Thank you!',
                    created_at: '2026-11-09T09:15:00.000000Z',
                    user: { id: 99, name: 'Thida Swe' }
                }
            ];
        }
        const avgRating = tip.feedbacks.length
            ? tip.feedbacks.reduce((s, f) => s + Number(f.rating || 0), 0) / tip.feedbacks.length
            : 4.8;
        return {
            data: {
                tip: {
                    ...tip,
                    author: {
                        ...(tip.author || { id: 1, name: 'System Admin' }),
                        health_tips_count: mockHealthTips.length
                    }
                },
                related: mockHealthTips.filter(t => t.id !== tip.id).slice(0, 3),
                stats: {
                    rating: avgRating,
                    feedbacks_count: tip.feedbacks.length,
                    average_rating: avgRating,
                    total_feedbacks: tip.feedbacks.length,
                    views: 1254
                }
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 36. Admin Suppliers: /admin/suppliers, /admin/suppliers/:id
    if (cleanPath === '/admin/suppliers') {
        if (method === 'post') {
            const body = parseRequestBody(config.data);
            const created = {
                id: demoSuppliersState.length + 10,
                name: body.name || 'New Supplier',
                phone: body.phone || '09111222333',
                address: body.address || 'Yangon',
                products_count: 0,
                purchases_count: 0
            };
            demoSuppliersState.push(created);
            return { data: created, status: 201, statusText: 'Created', config, headers: {} };
        }
        const totalProds = demoSuppliersState.reduce((s, x) => s + (x.products_count || 0), 0);
        const totalOrders = demoSuppliersState.reduce((s, x) => s + (x.purchases_count || 0), 0);
        return {
            data: {
                suppliers: demoSuppliersState,
                stats: {
                    total_suppliers: demoSuppliersState.length,
                    avg_products: demoSuppliersState.length ? Math.round(totalProds / demoSuppliersState.length) : 0,
                    total_orders: totalOrders
                }
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    const supplierMatch = cleanPath.match(/^\/admin\/suppliers\/(\d+)$/);
    if (supplierMatch) {
        const supId = parseInt(supplierMatch[1], 10);
        const idx = demoSuppliersState.findIndex(s => s.id === supId);
        if (method === 'delete') {
            if (idx !== -1) demoSuppliersState.splice(idx, 1);
            return { data: { message: 'Supplier removed' }, status: 200, statusText: 'OK', config, headers: {} };
        }
        if (idx !== -1) Object.assign(demoSuppliersState[idx], parseRequestBody(config.data));
        return { data: demoSuppliersState[idx] || {}, status: 200, statusText: 'OK', config, headers: {} };
    }

    // 37. Admin Promotions: /admin/promotions, /admin/promotions/products, /admin/promotions/:id
    if (cleanPath === '/admin/promotions/products') {
        const prods = mockProducts.map(p => ({
            id: p.id,
            name: p.name,
            price: p.price,
            category_id: p.category_id,
            category_name: p.category?.name || 'General',
            image_path: p.pictures?.[0]?.image_path || null
        }));
        return { data: { products: prods }, status: 200, statusText: 'OK', config, headers: {} };
    }

    if (cleanPath === '/admin/promotions') {
        if (method === 'post') {
            const body = parseRequestBody(config.data);
            const created = {
                id: demoPromotionsState.length + 10,
                title: body.title || 'New Promotion',
                type: body.discount_type || body.type || 'percentage',
                promotion_scope: body.promotion_scope || 'item',
                discount_value: body.discount_value || 10,
                start_date: body.start_date || '2026-11-01',
                end_date: body.end_date || '2027-03-31',
                is_active: 1,
                products: []
            };
            demoPromotionsState.push(created);
            return { data: { promotion: created }, status: 201, statusText: 'Created', config, headers: {} };
        }
        return {
            data: {
                promotions: demoPromotionsState,
                stats: { total: demoPromotionsState.length, active: demoPromotionsState.filter(p => p.is_active).length }
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    const promoMatch = cleanPath.match(/^\/admin\/promotions\/(\d+)$/);
    if (promoMatch) {
        const promoId = parseInt(promoMatch[1], 10);
        const idx = demoPromotionsState.findIndex(p => p.id === promoId);
        if (method === 'delete') {
            if (idx !== -1) demoPromotionsState.splice(idx, 1);
            return { data: { message: 'Promotion deleted' }, status: 200, statusText: 'OK', config, headers: {} };
        }
        if (method === 'put' || method === 'patch') {
            if (idx !== -1) Object.assign(demoPromotionsState[idx], parseRequestBody(config.data));
            return { data: { promotion: demoPromotionsState[idx] }, status: 200, statusText: 'OK', config, headers: {} };
        }
        return { data: { promotion: demoPromotionsState[idx] || demoPromotionsState[0] }, status: 200, statusText: 'OK', config, headers: {} };
    }

    // 38. Admin Purchases: /admin/purchases
    if (cleanPath === '/admin/purchases') {
        if (method === 'post') {
            return { data: { message: 'Purchase recorded in demo mode' }, status: 201, statusText: 'Created', config, headers: {} };
        }
        const samplePurchases = [
            {
                id: 1,
                purchase_date: '2026-11-02T10:00:00.000000Z',
                total_amount: '485000.00',
                supplier: demoSuppliersState[0],
                user: { id: 1, name: 'System Admin' },
                purchase_products: [
                    { id: 1, quantity: 100, purchase_price: '1100.00', sale_price: '1500.00', product: mockProducts[0] },
                    { id: 2, quantity: 50, purchase_price: '7500.00', sale_price: '9500.00', product: mockProducts[3] }
                ]
            },
            {
                id: 2,
                purchase_date: '2026-11-05T14:30:00.000000Z',
                total_amount: '320000.00',
                supplier: demoSuppliersState[1],
                user: { id: 3, name: 'Dr. Phil Pharmacist' },
                purchase_products: [
                    { id: 3, quantity: 40, purchase_price: '8000.00', sale_price: '10500.00', product: mockProducts[10] }
                ]
            }
        ];
        return {
            data: {
                purchases: {
                    data: samplePurchases,
                    current_page: 1,
                    last_page: 1,
                    total: samplePurchases.length
                },
                stats: {
                    total_purchases: samplePurchases.length,
                    total_value: 805000,
                    this_month_value: 805000,
                    top_supplier: { name: 'Mega Lifesciences Ltd.', total: 485000 }
                }
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 39. Admin Inventory (Expired, Expiring Soon, Disposals, Low Stock / Reorder Alerts, Adjustments)
    if (cleanPath === '/admin/inventory/expired-items' || cleanPath === '/admin/expired') {
        return {
            data: {
                expired_items: [],
                stats: {
                    currently_expired: 0,
                    currently_expired_qty: 0,
                    expiring_soon_count: 2,
                    disposals_this_month: 0,
                    value_at_risk: 28500
                }
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    if (cleanPath === '/admin/inventory/expiring-soon-configured') {
        const soonDate = new Date(Date.now() + 18 * 86400000).toISOString();
        const expiringSoon = mockProducts.slice(0, 2).map((p, idx) => ({
            id: 500 + idx,
            product_id: p.id,
            batch_number: `VC-EXP0${idx + 1}`,
            instock_quantity: 12,
            purchase_price: 1100,
            sale_price: parseFloat(p.price || 1500),
            expired_date: soonDate,
            product: p,
            purchase_product: { purchase: { supplier: demoSuppliersState[idx] } }
        }));
        return { data: { expiring_soon: expiringSoon }, status: 200, statusText: 'OK', config, headers: {} };
    }

    if (cleanPath === '/admin/inventory/disposals') {
        return { data: [], status: 200, statusText: 'OK', config, headers: {} };
    }

    if (cleanPath === '/admin/inventory/expired-items/dispose' || cleanPath === '/admin/inventory/adjustments') {
        return { data: { message: 'Inventory updated successfully' }, status: 200, statusText: 'OK', config, headers: {} };
    }

    if (cleanPath === '/admin/inventory/low-stock' || cleanPath === '/admin/reorder-alerts') {
        const alerts = mockProducts.slice(0, 4).map((p, idx) => ({
            id: p.id,
            name: p.name,
            category: p.category?.name || 'Medicines',
            current_stock: idx === 0 ? 3 : 7,
            reorder_level: p.minimum_quantity || 10,
            severity: idx === 0 ? 'critical' : 'warning',
            supplier_id: demoSuppliersState[idx % demoSuppliersState.length].id,
            supplier_name: demoSuppliersState[idx % demoSuppliersState.length].name,
            last_stocked_date: 'Nov 02, 2026'
        }));
        return {
            data: {
                alerts,
                stats: {
                    critical: 1,
                    warning: 3,
                    notice: 0,
                    total: alerts.length
                }
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 40. Admin Financial Reports & Profit/Loss Ledger
    if (cleanPath === '/admin/reports/overview') {
        return {
            data: {
                summary: {
                    total_revenue: 1360000,
                    revenue_trend: 14.2,
                    total_refunds: 0,
                    gross_profit: 382000,
                    margin: 28.1,
                    recoverable_returns: 0,
                    total_losses: 12000,
                    external_expenses: 85000,
                    net_profit: 330000
                }
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    if (cleanPath === '/admin/reports/charts') {
        const days = [6, 5, 4, 3, 2, 1, 0].map(offset => {
            const d = new Date(Date.now() - offset * 86400000).toISOString().split('T')[0];
            const rev = 150000 + ((7 - offset) * 18000);
            return { date: d, revenue: rev, profit: Math.round(rev * 0.28) };
        });
        return { data: days, status: 200, statusText: 'OK', config, headers: {} };
    }

    if (cleanPath === '/admin/reports/losses') {
        return {
            data: [
                { reason: 'expired', value: 7500 },
                { reason: 'damaged', value: 4500 }
            ],
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    if (cleanPath === '/admin/reports/top-profitable') {
        const topProf = mockProducts.slice(0, 8).map((p, i) => {
            const units = 90 - i * 8;
            const rev = units * parseFloat(p.price || 1500);
            return {
                product_id: p.id,
                units_sold: units,
                revenue: rev,
                gross_profit: Math.round(rev * 0.28),
                product: p
            };
        });
        return { data: topProf, status: 200, statusText: 'OK', config, headers: {} };
    }

    if (cleanPath === '/admin/reports/detailed-ledger') {
        const ledgerRows = [
            {
                id: 'ORD-101',
                date: '2026-11-04',
                type: 'sale',
                category: 'Pharmacy Order',
                title: 'Order #101 — Biogesic & Enervon C',
                revenue: 24500,
                cost: 17600,
                profit_impact: 6900,
                reference: 'REC-2026-001'
            },
            {
                id: 'ORD-102',
                date: '2026-11-05',
                type: 'sale',
                category: 'Pharmacy Order',
                title: 'Order #102 — Alaxan FR Capsule',
                revenue: 18000,
                cost: 12900,
                profit_impact: 5100,
                reference: 'REC-2026-002'
            },
            {
                id: 'INC-2',
                date: '2026-11-05',
                type: 'income',
                category: 'Consultation & Services',
                title: 'Blood Pressure & Glucose Screening Fees',
                revenue: 45000,
                cost: 0,
                profit_impact: 45000,
                reference: 'INC-2026-1102'
            },
            {
                id: 'EXP-1',
                date: '2026-11-03',
                type: 'expense',
                category: 'Utilities & Cold Chain',
                title: 'Pharmacy Electricity & Vaccine Refrigerator Power',
                revenue: 0,
                cost: 85000,
                profit_impact: -85000,
                reference: 'EXP-2026-1101'
            }
        ];
        return {
            data: {
                data: ledgerRows,
                summary: { total_profit_impact: 330000 }
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    // 41. Admin External Transactions: /admin/external-transactions
    if (cleanPath === '/admin/external-transactions/categories') {
        return {
            data: {
                expense: ['Utilities & Cold Chain', 'Store Rent', 'Packaging & Bags', 'Delivery Fuel', 'Maintenance'],
                income: ['Consultation & Services', 'Health Screening', 'Supplier Rebate']
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    if (cleanPath === '/admin/external-transactions') {
        if (method === 'post') {
            const body = parseRequestBody(config.data);
            const item = { id: demoExternalTransactionsState.length + 10, ...body };
            demoExternalTransactionsState.unshift(item);
            return { data: item, status: 201, statusText: 'Created', config, headers: {} };
        }
        const totalExp = demoExternalTransactionsState.filter(t => t.type === 'expense').reduce((s, t) => s + parseFloat(t.amount || 0), 0);
        const totalInc = demoExternalTransactionsState.filter(t => t.type === 'income').reduce((s, t) => s + parseFloat(t.amount || 0), 0);
        return {
            data: {
                transactions: { data: demoExternalTransactionsState },
                stats: { total_expenses: totalExp, total_income: totalInc }
            },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    const extTxMatch = cleanPath.match(/^\/admin\/external-transactions\/(\d+)$/);
    if (extTxMatch) {
        const txId = parseInt(extTxMatch[1], 10);
        const idx = demoExternalTransactionsState.findIndex(t => t.id === txId);
        if (method === 'delete') {
            if (idx !== -1) demoExternalTransactionsState.splice(idx, 1);
            return { data: { message: 'Deleted' }, status: 200, statusText: 'OK', config, headers: {} };
        }
        if (idx !== -1) Object.assign(demoExternalTransactionsState[idx], parseRequestBody(config.data));
        return { data: demoExternalTransactionsState[idx] || {}, status: 200, statusText: 'OK', config, headers: {} };
    }

    // 42. Admin Site Settings Update: /admin/site-settings
    if (cleanPath === '/admin/site-settings') {
        return {
            data: { message: 'Settings updated successfully', settings: mockSiteSettings },
            status: 200,
            statusText: 'OK',
            config,
            headers: {}
        };
    }

    return null;

}
