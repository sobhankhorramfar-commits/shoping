import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Plus, Edit, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getProducts, Product } from "@/services/adminApi";

const ProductsList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      try {
        const { data } = await getProducts(page, 20, search);
        setProducts(data);
      } catch (error) {
        console.error("Error loading products:", error);
      } finally {
        setIsLoading(false);
      }
    };

    const timer = setTimeout(loadProducts, 300);
    return () => clearTimeout(timer);
  }, [search, page]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold">محصولات</h1>
          <p className="text-muted-foreground mt-1">مدیریت محصولات فروشگاه</p>
        </div>
        <Button className="rounded-lg gap-2">
          <Plus className="w-4 h-4" />
          محصول جدید
        </Button>
      </motion.div>

      {/* Search & Filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex gap-4 items-center"
      >
        <div className="flex-1 relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="جستجو در محصولات..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full pl-4 pr-10 py-2 rounded-lg border border-border/40 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--rose-gold-mist))]"
          />
        </div>
        <Button variant="outline" className="rounded-lg">
          فیلترها
        </Button>
      </motion.div>

      {/* Products Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="rounded-xl bg-white border border-border/40 overflow-hidden"
      >
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 border-3 border-border/40 border-t-[hsl(var(--rose-gold-mist))] rounded-full"
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              {/* Header */}
              <thead className="bg-background/50 border-b border-border/40">
                <tr>
                  <th className="px-6 py-3 text-right text-sm font-semibold">نام محصول</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold">SKU</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold">قیمت</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold">موجودی</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold">وضعیت</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold">عملیات</th>
                </tr>
              </thead>

              {/* Body */}
              <tbody>
                {products.map((product, index) => (
                  <motion.tr
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-border/40 hover:bg-background/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.images[0]}
                          alt={product.titleFa}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium text-sm">{product.titleFa}</p>
                          <p className="text-xs text-muted-foreground">{product.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">{product.sku}</td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-2">
                        {product.salePrice ? (
                          <>
                            <span className="line-through text-muted-foreground">
                              {(product.price / 1000).toFixed(0)}K
                            </span>
                            <span className="font-bold text-green-600">
                              {(product.salePrice / 1000).toFixed(0)}K
                            </span>
                          </>
                        ) : (
                          <span className="font-bold">
                            {(product.price / 1000).toFixed(0)}K
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                        {product.variants.reduce((sum, v) => sum + v.inventory, 0)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          product.available
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {product.available ? "موجود" : "ناموجود"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4 text-blue-600" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="p-2 hover:bg-amber-50 rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4 text-amber-600" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {!isLoading && products.length > 0 && (
          <div className="px-6 py-4 border-t border-border/40 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              صفحهٔ {page} از تعداد کل
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
              >
                قبلی
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(page + 1)}
              >
                بعدی
              </Button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ProductsList;
