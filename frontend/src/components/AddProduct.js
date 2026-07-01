import React, { useState } from 'react';

function AddProduct({ onProductAdded }) {
  const [formData, setFormData] = useState({ name: '', description: '', price: '', image_url: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const validate = () => {
    const e = {};
    const name = formData.name.trim(), desc = formData.description.trim(), url = formData.image_url.trim();
    if (!name) e.name = 'Product name is required.';
    else if (name.length < 2) e.name = 'Name must be at least 2 characters.';
    else if (name.length > 150) e.name = 'Name must not exceed 150 characters.';
    if (!desc) e.description = 'Description is required.';
    else if (desc.length < 10) e.description = 'Description must be at least 10 characters.';
    if (!formData.price && formData.price !== 0) e.price = 'Price is required.';
    else if (isNaN(formData.price) || Number(formData.price) <= 0) e.price = 'Price must be a positive number.';
    else if (Number(formData.price) > 9999999.99) e.price = 'Price exceeds maximum value.';
    if (!url) e.image_url = 'Image URL is required.';
    else if (!url.startsWith('http://') && !url.startsWith('https://')) e.image_url = 'URL must start with http:// or https://.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (ev) => {
    const { name, value } = ev.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    setServerError(''); setSuccessMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setServerError(''); setSuccessMsg('');
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/products', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formData.name.trim(), description: formData.description.trim(), price: parseFloat(formData.price), image_url: formData.image_url.trim() })
      });
      const result = await res.json();
      if (result.success) {
        setSuccessMsg(`"${result.product.name}" added successfully!`);
        setFormData({ name: '', description: '', price: '', image_url: '' });
        setTimeout(() => onProductAdded(), 1200);
      } else {
        setServerError(result.errors ? result.errors.join(' ') : result.error || 'An unexpected error occurred.');
      }
    } catch (err) {
      setServerError('Could not connect to the server. Make sure the backend is running.');
    } finally { setIsSubmitting(false); }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <div className="form-top">
          <div className="form-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32">
              <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" />
            </svg>
          </div>
          <h2>Add a New Watch</h2>
          <p>Fill in the details to add a new timepiece to the catalog.</p>
        </div>

        {successMsg && <div className="msg msg-ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18"><path d="M20 6L9 17l-5-5" /></svg>{successMsg}</div>}
        {serverError && <div className="msg msg-err"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>{serverError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className={`field ${errors.name ? 'field-err' : ''}`}>
            <label htmlFor="name">Product Name</label>
            <input type="text" id="name" name="name" placeholder="e.g. Rolex Submariner" value={formData.name} onChange={handleChange} maxLength={150} />
            {errors.name && <span className="ferr">{errors.name}</span>}
          </div>
          <div className={`field ${errors.description ? 'field-err' : ''}`}>
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" placeholder="Movement type, materials, water resistance..." value={formData.description} onChange={handleChange} rows={4} />
            {errors.description && <span className="ferr">{errors.description}</span>}
          </div>
          <div className={`field ${errors.price ? 'field-err' : ''}`}>
            <label htmlFor="price">Price (USD)</label>
            <input type="number" id="price" name="price" placeholder="0.00" value={formData.price} onChange={handleChange} min="0.01" step="0.01" />
            {errors.price && <span className="ferr">{errors.price}</span>}
          </div>
          <div className={`field ${errors.image_url ? 'field-err' : ''}`}>
            <label htmlFor="image_url">Image URL</label>
            <input type="url" id="image_url" name="image_url" placeholder="https://example.com/watch.jpg" value={formData.image_url} onChange={handleChange} />
            {errors.image_url && <span className="ferr">{errors.image_url}</span>}
          </div>

          {formData.image_url && formData.image_url.startsWith('http') && (
            <div className="preview-wrap">
              <label>Preview</label>
              <img src={formData.image_url} alt="Preview" className="preview-img"
                onError={(e) => { e.target.style.display = 'none'; }}
                onLoad={(e) => { e.target.style.display = 'block'; }} />
            </div>
          )}

          <button type="submit" className="btn-gold" disabled={isSubmitting}>
            {isSubmitting ? (<><span className="spin"></span>Adding...</>) : 'Add to Catalog'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;
