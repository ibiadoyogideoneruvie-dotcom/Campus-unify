import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { DELTA_INSTITUTIONS } from '../data/mockData';
import {
  ShoppingBag,
  Plus,
  Search,
  Filter,
  Heart,
  MessageCircle,
  Eye,
  Tag,
  MapPin,
  X,
  Check,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export const MarketplaceView = () => {
  const { user } = useAuth();
  const {
    products,
    addProduct,
    savedProductIds,
    toggleSaveProduct,
    startDirectMessage,
    addToast,
    allStudents,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(500000);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // New Product Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Phones and Gadgets');
  const [condition, setCondition] = useState('Used - Like New');
  const [location, setLocation] = useState('Abraka (Site III Gate)');
  const [imageUrl, setImageUrl] = useState('');

  const CATEGORIES = [
    'All',
    'Phones and Gadgets',
    'Laptops and Computers',
    'Fashion & Clothing',
    'Shoes and Bags',
    'Books and Study Materials',
    'Electronics & Appliances',
    'Campus Accommodation',
    'Food and Provisions',
    'Student Services & Freelancing',
  ];

  const PRODUCT_IMAGE_PRESETS = [
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80',
  ];

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCat =
      selectedCategory === 'All' || p.category === selectedCategory;

    const matchesPrice = p.price <= maxPrice;

    return matchesSearch && matchesCat && matchesPrice;
  });

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!title || !price) {
      addToast({ type: 'error', message: 'Title and price are required' });
      return;
    }

    addProduct({
      title,
      description,
      price,
      category,
      condition,
      location,
      image: imageUrl || PRODUCT_IMAGE_PRESETS[0],
    });

    // Reset and close
    setTitle('');
    setDescription('');
    setPrice('');
    setImageUrl('');
    setIsCreateModalOpen(false);
  };

  const handleContactSeller = (product) => {
    // Look up seller
    const seller = allStudents.find((s) => s.id === product.sellerId) || {
      id: product.sellerId,
      fullName: product.sellerName,
      avatar: product.sellerAvatar,
      institutionAbbr: product.institution,
    };

    const initialInquiry = `Hello ${product.sellerName}! I saw your "${product.title}" listed for ₦${product.price.toLocaleString()} on CampusUnify Marketplace. Is it still available for inspection on campus?`;
    startDirectMessage(seller, initialInquiry);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Top Banner & Search */}
      <div
        className="glass-panel"
        style={{
          padding: '24px',
          background: 'var(--bg-secondary)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShoppingBag size={24} color="var(--accent-emerald)" />
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Student Marketplace (₦)</h2>
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Buy & sell safely with verified students across Delta State. Zero broker fees.
            </p>
          </div>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="btn-primary"
            style={{ padding: '10px 20px', fontSize: '0.88rem' }}
          >
            <Plus size={16} />
            <span>Post a Listing</span>
          </button>
        </div>

        {/* Search & Max Price Slider */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '14px', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search gadgets, books, hostels, electronics..."
              style={{ width: '100%', paddingLeft: '40px', fontSize: '0.9rem' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
              Max: <strong>₦{maxPrice.toLocaleString()}</strong>
            </span>
            <input
              type="range"
              min="10000"
              max="600000"
              step="10000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{ width: '120px' }}
            />
          </div>
        </div>

        {/* Categories Bar */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  background: isSelected ? 'var(--primary)' : 'var(--bg-tertiary)',
                  color: isSelected ? '#ffffff' : 'var(--text-secondary)',
                  border: '1px solid var(--border-color)',
                  flexShrink: 0,
                  transition: 'all 0.15s ease',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px',
        }}
      >
        {filteredProducts.map((prod) => {
          const isSaved = savedProductIds.includes(prod.id);
          const isMyListing = user?.id === prod.sellerId;

          return (
            <div
              key={prod.id}
              className="glass-panel"
              style={{
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'transform var(--transition-fast)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              {/* Product Image */}
              <div style={{ position: 'relative', height: '190px' }}>
                <img
                  src={prod.image}
                  alt={prod.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <button
                  onClick={() => toggleSaveProduct(prod.id)}
                  style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: 'rgba(0, 0, 0, 0.5)',
                    backdropFilter: 'blur(6px)',
                    color: isSaved ? 'var(--accent-pink)' : '#ffffff',
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  title="Save to favorites"
                >
                  <Heart size={16} fill={isSaved ? 'var(--accent-pink)' : 'none'} />
                </button>

                <span
                  style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '10px',
                    background: 'rgba(8, 12, 22, 0.8)',
                    backdropFilter: 'blur(6px)',
                    color: '#ffffff',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  {prod.condition}
                </span>
              </div>

              {/* Product Body */}
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-emerald)' }}>
                    ₦{prod.price.toLocaleString()}
                  </div>
                  <h4
                    style={{
                      fontSize: '0.94rem',
                      fontWeight: 700,
                      marginTop: '4px',
                      lineHeight: 1.3,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {prod.title}
                  </h4>
                </div>

                <p
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.4,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {prod.description}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  <MapPin size={13} color="var(--primary)" />
                  <span>{prod.location} ({prod.institution})</span>
                </div>

                {/* Seller & Action */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '10px',
                    borderTop: '1px solid var(--border-color)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <img
                      src={prod.sellerAvatar}
                      alt={prod.sellerName}
                      style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <span style={{ fontSize: '0.76rem', fontWeight: 600 }}>{prod.sellerName.split(' ')[0]}</span>
                  </div>

                  {!isMyListing ? (
                    <button
                      onClick={() => handleContactSeller(prod)}
                      className="btn-primary"
                      style={{ padding: '6px 14px', fontSize: '0.78rem' }}
                    >
                      <MessageCircle size={14} />
                      <span>Contact Seller</span>
                    </button>
                  ) : (
                    <span className="badge badge-purple" style={{ fontSize: '0.7rem' }}>
                      Your Listing
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CREATE PRODUCT MODAL */}
      {isCreateModalOpen && (
        <div className="modal-overlay" onClick={() => setIsCreateModalOpen(false)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '540px', padding: '24px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShoppingBag size={20} color="var(--accent-emerald)" />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Post Marketplace Listing</h3>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                style={{ color: 'var(--text-muted)', padding: '6px', borderRadius: '50%', background: 'var(--bg-tertiary)' }}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                  Listing Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. HP EliteBook 840 G5 / Self-Contain Room at Site III"
                  required
                  style={{ width: '100%' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                    Price in Nigerian Naira (₦) *
                  </label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="e.g. 85000"
                    required
                    style={{ width: '100%' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                    Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    style={{ width: '100%' }}
                  >
                    {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                    Item Condition
                  </label>
                  <select
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    style={{ width: '100%' }}
                  >
                    <option value="Brand New">Brand New</option>
                    <option value="Used - Like New">Used - Like New</option>
                    <option value="Used - Good">Used - Good</option>
                    <option value="Refurbished">Refurbished</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                    Campus Location / Landmark
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. DELSU Site II / FUPRE Gate"
                    style={{ width: '100%' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                  Description & Specifications
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide details about condition, battery life, included accessories, or rental terms..."
                  rows={3}
                  style={{ width: '100%', resize: 'vertical' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                  Select or Paste Photo Preset
                </label>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '6px' }}>
                  {PRODUCT_IMAGE_PRESETS.map((pImg, i) => (
                    <img
                      key={i}
                      src={pImg}
                      alt="preset"
                      onClick={() => setImageUrl(pImg)}
                      style={{
                        width: '42px',
                        height: '34px',
                        borderRadius: '4px',
                        objectFit: 'cover',
                        cursor: 'pointer',
                        border: imageUrl === pImg ? '2px solid var(--accent-emerald)' : '1px solid var(--border-color)',
                      }}
                    />
                  ))}
                </div>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="Or paste external image URL"
                  style={{ width: '100%', fontSize: '0.82rem' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="btn-secondary"
                  style={{ flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ flex: 2, background: 'var(--accent-emerald)' }}
                >
                  Publish Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
