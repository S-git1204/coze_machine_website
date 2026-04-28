import { categories, products } from '../data';

export function renderProductsPage(
  onNavigate: (page: string, param?: string) => void,
  categoryId?: string
): string {
  const filteredProducts = categoryId
    ? products.filter(p => p.categoryId === categoryId)
    : products;

  const currentCategory = categories.find(c => c.id === categoryId);

  return `
    <div class="min-h-screen bg-gray-50">
      <!-- Page Header -->
      <div class="bg-white border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 class="text-3xl font-bold text-gray-900 mb-2">
                ${currentCategory ? currentCategory.name : '全部产品'}
              </h1>
              <p class="text-gray-600">
                ${currentCategory ? currentCategory.description : `共 ${products.length} 款产品`}
              </p>
            </div>
            <div class="flex items-center space-x-2 text-sm">
              <button 
                onclick="window.router && window.router.navigate('home')"
                class="text-gray-500 hover:text-blue-600 transition-colors"
              >
                首页
              </button>
              <span class="text-gray-400">/</span>
              <button 
                onclick="window.router && window.router.navigate('products')"
                class="${!currentCategory ? 'text-blue-600 font-medium' : 'text-gray-500 hover:text-blue-600'} transition-colors"
              >
                产品中心
              </button>
              ${currentCategory ? `
                <span class="text-gray-400">/</span>
                <span class="text-blue-600 font-medium">${currentCategory.name}</span>
              ` : ''}
            </div>
          </div>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <!-- Sidebar -->
          <div class="lg:col-span-1">
            <div class="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <h3 class="text-lg font-semibold text-gray-900 mb-4">产品分类</h3>
              <ul class="space-y-2">
                <li>
                  <button 
                    onclick="window.router && window.router.navigate('products')"
                    class="w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${
                      !categoryId 
                        ? 'bg-blue-50 text-blue-600 font-medium' 
                        : 'text-gray-700 hover:bg-gray-50'
                    }"
                  >
                    全部产品
                    <span class="float-right text-gray-500">${products.length}</span>
                  </button>
                </li>
                ${categories.map(cat => {
                  const count = products.filter(p => p.categoryId === cat.id).length;
                  return `
                    <li>
                      <button 
                        onclick="window.router && window.router.navigate('category', '${cat.id}')"
                        class="w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${
                          categoryId === cat.id 
                            ? 'bg-blue-50 text-blue-600 font-medium' 
                            : 'text-gray-700 hover:bg-gray-50'
                        }"
                      >
                        ${cat.icon} ${cat.name}
                        <span class="float-right text-gray-500">${count}</span>
                      </button>
                    </li>
                  `;
                }).join('')}
              </ul>

              <!-- Contact Card -->
              <div class="mt-8 p-4 bg-blue-50 rounded-lg">
                <h4 class="font-semibold text-gray-900 mb-2">需要帮助？</h4>
                <p class="text-sm text-gray-600 mb-3">
                  我们的销售团队随时为您提供专业咨询
                </p>
                <a 
                  href="tel:400-888-6666"
                  class="text-blue-600 font-semibold text-sm hover:text-blue-700"
                >
                  400-888-6666
                </a>
              </div>
            </div>
          </div>

          <!-- Product Grid -->
          <div class="lg:col-span-3">
            ${filteredProducts.length > 0 ? `
              <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                ${filteredProducts.map(product => `
                  <div 
                    onclick="window.router && window.router.navigate('product', '${product.id}')"
                    class="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer group"
                  >
                    <div class="relative overflow-hidden">
                      <img 
                        src="${product.image}" 
                        alt="${product.name}"
                        class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      ${product.status === 'in-stock' ? `
                        <div class="absolute top-3 left-3 bg-green-500 text-white text-xs px-2 py-1 rounded">
                          现货
                        </div>
                      ` : product.status === 'pre-order' ? `
                        <div class="absolute top-3 left-3 bg-orange-500 text-white text-xs px-2 py-1 rounded">
                          预购
                        </div>
                      ` : `
                        <div class="absolute top-3 left-3 bg-gray-500 text-white text-xs px-2 py-1 rounded">
                          定制
                        </div>
                      `}
                    </div>
                    <div class="p-5">
                      <div class="text-sm text-blue-600 mb-2">${product.category}</div>
                      <h3 class="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        ${product.name}
                      </h3>
                      <p class="text-gray-600 text-sm line-clamp-2 mb-4">
                        ${product.description}
                      </p>
                      <div class="flex justify-between items-center pt-4 border-t border-gray-100">
                        <span class="text-lg font-bold text-gray-900">${product.price || '面议'}</span>
                        <button class="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center">
                          查看详情
                          <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : `
              <div class="bg-white rounded-xl p-12 text-center">
                <div class="text-6xl mb-4">🔍</div>
                <h3 class="text-xl font-semibold text-gray-900 mb-2">暂无产品</h3>
                <p class="text-gray-600 mb-4">该分类下暂无产品</p>
                <button 
                  onclick="window.router && window.router.navigate('products')"
                  class="text-blue-600 hover:text-blue-700 font-medium"
                >
                  查看全部产品
                </button>
              </div>
            `}
          </div>
        </div>
      </div>
    </div>
  `;
}
