import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { 
    Search, 
    Package, 
    ChevronRight, 
    ChevronLeft,
    RefreshCw,
    X
} from 'lucide-react';
import ProductCard from '../components/common/ProductCard';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    
    // Filter States
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedType, setSelectedType] = useState('all');
    const [search, setSearch] = useState('');
    const [appliedSearch, setAppliedSearch] = useState('');

    const fetchData = async (page = 1) => {
        setIsLoading(true);
        try {
            const [productsRes, categoriesRes] = await Promise.all([
                api.get(`/products`, {
                    params: {
                        page,
                        category_id: selectedCategory,
                        search: appliedSearch,
                        type: selectedType !== 'all' ? selectedType : null
                    }
                }),
                api.get('/categories')
            ]);

            setProducts(productsRes.data.data);
            setTotalPages(productsRes.data.last_page);
            setTotalResults(productsRes.data.total);
            setCategories(categoriesRes.data);
            setIsLoading(false);
        } catch (err) {
            console.error("Error fetching data:", err);
            setIsLoading(false);
        }
    };

    // Live debounced search so mobile, tablet, and desktop filter automatically while typing
    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== appliedSearch) {
                setAppliedSearch(search);
                setCurrentPage(1);
            }
        }, 250);
        return () => clearTimeout(timer);
    }, [search, appliedSearch]);

    useEffect(() => {
        fetchData(currentPage);
    }, [currentPage, selectedCategory, selectedType, appliedSearch]);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setAppliedSearch(search);
        setCurrentPage(1);
        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }
    };

    const handleClearAll = () => {
        setSearch('');
        setAppliedSearch('');
        setSelectedCategory('');
        setSelectedType('all');
        setCurrentPage(1);
    };

    return (
        <div className="bg-white min-h-screen pb-20">
            {/* Header & Filter Panel */}
            <div className="bg-white border-b border-gray-100 lg:sticky lg:top-[76px] z-30">
                <div className="container mx-auto px-4 py-4 md:py-6 lg:px-12">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Our Products</h1>
                            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">
                                {totalResults} products found {selectedCategory && `in ${categories.find(c => c.id == selectedCategory)?.name}`} {selectedType !== 'all' && `(${selectedType.replace('_', ' ')})`}
                            </p>
                        </div>
                    </div>

                    {/* Filter Panel */}
                    <div className="mt-4">
                        <div className="bg-gray-50 rounded-xl p-4 sm:p-6 border border-gray-100 shadow-sm">
                            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-4 items-end">
                                {/* Search */}
                                <div className="sm:col-span-2 md:col-span-5">
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Search</label>
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
                                        <input 
                                            type="search"
                                            enterKeyHint="search"
                                            placeholder="Search medicines, brands, or symptoms..."
                                            value={search}
                                            onChange={(e) => {
                                                const val = e.target.value;
                                                setSearch(val);
                                                if (!val) {
                                                    setAppliedSearch('');
                                                    setCurrentPage(1);
                                                }
                                            }}
                                            className="w-full pl-9 pr-8 py-2.5 bg-white border border-gray-200 rounded-[4px] outline-none focus:ring-2 focus:ring-primary-green/20 focus:border-primary-green font-bold text-xs text-gray-700 transition-all [&::-webkit-search-cancel-button]:hidden"
                                        />
                                        {search && (
                                            <button
                                                type="button"
                                                onClick={() => { setSearch(''); setAppliedSearch(''); setCurrentPage(1); }}
                                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-0.5"
                                                title="Clear search"
                                            >
                                                <X size={13} />
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {/* Category */}
                                <div className="md:col-span-4">
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Category</label>
                                    <select 
                                        value={selectedCategory}
                                        onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }}
                                        className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-[4px] outline-none focus:ring-2 focus:ring-primary-green/20 focus:border-primary-green font-bold text-xs text-gray-700 appearance-none cursor-pointer transition-all"
                                    >
                                        <option value="">All Categories</option>
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Type */}
                                <div className="md:col-span-3">
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Product Type</label>
                                        {(search || appliedSearch || selectedCategory || selectedType !== 'all') && (
                                            <button 
                                                type="button"
                                                onClick={handleClearAll}
                                                className="text-[10px] font-bold text-primary-green hover:underline flex items-center gap-1 transition-colors"
                                            >
                                                <RefreshCw size={10} strokeWidth={2.5} /> Reset Filters
                                            </button>
                                        )}
                                    </div>
                                    <select 
                                        value={selectedType}
                                        onChange={(e) => { setSelectedType(e.target.value); setCurrentPage(1); }}
                                        className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-[4px] outline-none focus:ring-2 focus:ring-primary-green/20 focus:border-primary-green font-bold text-xs text-gray-700 appearance-none cursor-pointer transition-all"
                                    >
                                        <option value="all">All Products</option>
                                        <option value="top_sellers">Top Selling Products</option>
                                        <option value="promotions">Promotional Items</option>
                                    </select>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <div className="container mx-auto px-4 py-8 sm:py-12 lg:px-12">
                {isLoading ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6 lg:gap-8">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => (
                            <div key={i} className="animate-pulse space-y-4">
                                <div className="aspect-[4/5] bg-gray-50 rounded-[4px] border border-gray-100"></div>
                                <div className="h-4 bg-gray-50 rounded w-3/4"></div>
                                <div className="h-4 bg-gray-50 rounded w-1/2"></div>
                            </div>
                        ))}
                    </div>
                ) : products.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6 lg:gap-8">
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24 sm:py-40 px-4 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                        <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full shadow-inner mb-6">
                            <Package size={44} className="text-gray-200" />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black text-gray-400 italic">Oops! No products match your criteria.</h3>
                        <p className="text-gray-400 font-medium mt-2 text-sm sm:text-base">Try relaxing your filters or searching for something else.</p>
                        <button 
                            onClick={handleClearAll}
                            className="mt-8 px-6 py-3 bg-primary-green text-white rounded-[4px] font-black uppercase tracking-widest text-xs shadow-xl shadow-primary-green/20 transition-all"
                        >
                            Reset All Filters
                        </button>
                    </div>
                )}

                {/* Pagination */}
                {!isLoading && totalPages > 1 && (
                    <div className="mt-16 sm:mt-24 flex flex-wrap justify-center items-center gap-2 sm:gap-3">
                        <button 
                            disabled={currentPage === 1}
                            onClick={() => { setCurrentPage(prev => prev - 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                            className="p-2.5 sm:p-4 bg-white border-2 border-gray-100 rounded-[4px] text-gray-400 hover:text-primary-green hover:border-primary-green disabled:opacity-20 transition-all shadow-sm group"
                        >
                            <ChevronLeft size={20} strokeWidth={3} />
                        </button>
                        
                        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
                            {[...Array(totalPages)].map((_, i) => (
                                <button 
                                    key={i}
                                    onClick={() => { setCurrentPage(i + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                    className={`w-10 h-10 sm:w-14 sm:h-14 rounded-[4px] text-xs sm:text-sm font-black transition-all ${
                                        currentPage === i + 1 
                                        ? 'bg-primary-green text-white shadow-xl shadow-primary-green/30 sm:scale-110' 
                                        : 'bg-white border-2 border-gray-100 text-gray-400 hover:border-gray-300'
                                    }`}
                                >
                                    {(i + 1).toString().padStart(2, '0')}
                                </button>
                            ))}
                        </div>

                        <button 
                            disabled={currentPage === totalPages}
                            onClick={() => { setCurrentPage(prev => prev + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                            className="p-2.5 sm:p-4 bg-white border-2 border-gray-100 rounded-[4px] text-gray-400 hover:text-primary-green hover:border-primary-green disabled:opacity-20 transition-all shadow-sm"
                        >
                            <ChevronRight size={20} strokeWidth={3} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Products;
