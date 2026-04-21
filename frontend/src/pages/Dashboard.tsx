import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { LogOut, Plus, Trash2, Edit3, Package, Loader2, AlertCircle } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  user: { email: string };
}

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Form State
  const [isAdding, setIsAdding] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);

  const fetchProducts = async () => {
    try {
      const { data } = await API.get('/products');
      setProducts(data);
    } catch (err: any) {
      setError('Failed to fetch products. Access denied.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await API.put(`/products/${editingProduct.id}`, { name, description, price, stock });
      } else {
        await API.post('/products', { name, description, price, stock });
      }
      fetchProducts();
      handleCloseForm();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save product');
    }
  };

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setDescription(product.description || '');
    setPrice(product.price);
    setStock(product.stock);
    setIsAdding(true);
  };

  const handleCloseForm = () => {
    setIsAdding(false);
    setEditingProduct(null);
    setName('');
    setDescription('');
    setPrice(0);
    setStock(0);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await API.delete(`/products/${id}`);
        fetchProducts();
      } catch (err: any) {
        setError('Failed to delete product');
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <nav className="border-b border-slate-800 bg-slate-800/50 px-6 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="h-8 w-8 text-blue-500" />
            <span className="text-xl font-bold tracking-tight">PrimeTrade</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden text-sm md:block">
              <span className="text-slate-400">Logged in as: </span>
              <span className="font-semibold">{user?.email}</span>
              <span className={`ml-2 rounded-full px-2 py-0.5 text-xs font-bold ${user?.role === 'ADMIN' ? 'bg-amber-500/20 text-amber-500' : 'bg-blue-500/20 text-blue-500'}`}>
                {user?.role}
              </span>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold transition-all hover:bg-slate-600"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl p-6 lg:p-10">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-bold text-white">Product Inventory</h1>
            <p className="mt-1 text-slate-400">Manage and track your crypto-native assets</p>
          </div>
          
          {user?.role === 'ADMIN' && (
            <button
              onClick={() => {
                if (isAdding && !editingProduct) handleCloseForm();
                else {
                  handleCloseForm();
                  setIsAdding(true);
                }
              }}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-blue-900/20 transition-all hover:bg-blue-700 active:scale-95"
            >
              <Plus className="h-5 w-5" />
              Add New Product
            </button>
          )}
        </div>

        {error && (
          <div className="mb-8 flex items-center gap-3 rounded-xl bg-red-500/10 p-4 text-red-400 ring-1 ring-red-500/20">
            <AlertCircle className="h-5 w-5" />
            {error}
          </div>
        )}

        {isAdding && (
          <div className="mb-12 rounded-2xl bg-slate-800 p-8 shadow-xl ring-1 ring-slate-700 animate-in fade-in slide-in-from-top-4 duration-300">
            <h2 className="mb-6 text-xl font-bold">{editingProduct ? 'Edit Product' : 'New Product'}</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="text-sm font-medium text-slate-400">Product Name</label>
                <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-lg bg-slate-700 p-3 text-white ring-1 ring-slate-600 focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-400">Description</label>
                <input value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 w-full rounded-lg bg-slate-700 p-3 text-white ring-1 ring-slate-600 focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-400">Price (USD)</label>
                <input required type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="mt-1 w-full rounded-lg bg-slate-700 p-3 text-white ring-1 ring-slate-600 focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-400">Stock Quantity</label>
                <input required type="number" value={stock} onChange={(e) => setStock(Number(e.target.value))} className="mt-1 w-full rounded-lg bg-slate-700 p-3 text-white ring-1 ring-slate-600 focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="lg:col-span-4 mt-2 flex gap-4">
                <button type="submit" className="rounded-lg bg-blue-600 px-8 py-3 font-bold hover:bg-blue-700">
                  {editingProduct ? 'Update Product' : 'Save Product'}
                </button>
                <button type="button" onClick={handleCloseForm} className="rounded-lg bg-slate-700 px-8 py-3 font-bold hover:bg-slate-600">Cancel</button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <Loader2 className="h-10 w-10 animate-spin text-blue-500" />
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-800/40 backdrop-blur-sm shadow-2xl">
            <table className="w-full text-left">
              <thead className="bg-slate-800/80 text-xs font-bold uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-6 py-4">Product Details</th>
                  <th className="px-6 py-4">Creator</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Stock</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-20 text-center text-slate-500">No products found. Add some to get started!</td>
                  </tr>
                ) : (
                  products.map((p) => (
                    <tr key={p.id} className="transition-colors hover:bg-slate-700/30">
                      <td className="px-6 py-5">
                        <p className="font-bold text-white">{p.name}</p>
                        <p className="text-sm text-slate-400">{p.description || 'No description'}</p>
                      </td>
                      <td className="px-6 py-5 text-sm">{p.user.email}</td>
                      <td className="px-6 py-5 font-mono text-blue-400">${p.price.toFixed(2)}</td>
                      <td className="px-6 py-5">
                        <span className={`rounded-full px-2 py-1 text-xs font-bold ${p.stock > 0 ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                          {p.stock} In Stock
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        {user?.role === 'ADMIN' ? (
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleDelete(p.id)} className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-500/20 hover:text-red-500">
                              <Trash2 className="h-5 w-5" />
                            </button>
                            <button 
                              onClick={() => handleEditClick(p)}
                              className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-blue-500/20 hover:text-blue-500"
                            >
                              <Edit3 className="h-5 w-5" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-600">View Only</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
