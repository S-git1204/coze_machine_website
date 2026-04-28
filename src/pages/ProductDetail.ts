import { products } from '../data';
import type { Product } from '../types';

export function renderProductDetailPage(
  onNavigate: (page: string, param?: string) => void,
  productId: string
): string {
  const product = products.find(p => p.id === productId);
  const relatedProducts = product 
    ? products.filter(p => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 3)
    : [];

  if (!product) {
    return `
      <div class="min-h-screen bg-gray-50 flex items-center justify-center">
        <div class="text-center">
          <div class="text-6xl mb-4">🔍</div>
          <h2 class="text-2xl font-bold text-gray-900 mb-2">产品未找到</h2>
          <p class="text-gray-600 mb-4">抱歉，您查找的产品不存在</p>
          <button 
            onclick="window.router && window.router.navigate('products')"
            class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            返回产品列表
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div class="min-h-screen bg-gray-50">
      <!-- Breadcrumb -->
      <div class="bg-white border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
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
              class="text-gray-500 hover:text-blue-600 transition-colors"
            >
              产品中心
            </button>
            <span class="text-gray-400">/</span>
            <button 
              onclick="window.router && window.router.navigate('category', '${product.categoryId}')"
              class="text-gray-500 hover:text-blue-600 transition-colors"
            >
              ${product.category}
            </button>
            <span class="text-gray-400">/</span>
            <span class="text-gray-900 font-medium truncate max-w-[200px]">${product.name}</span>
          </div>
        </div>
      </div>

      <!-- Product Detail -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-10">
            <!-- Product Image -->
            <div class="relative">
              <div class="aspect-square rounded-xl overflow-hidden bg-gray-100">
                <img 
                  src="${product.image}" 
                  alt="${product.name}"
                  class="w-full h-full object-cover"
                />
              </div>
              ${product.status === 'in-stock' ? `
                <div class="absolute top-4 left-4 bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
                  现货供应
                </div>
              ` : product.status === 'pre-order' ? `
                <div class="absolute top-4 left-4 bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
                  接受预购
                </div>
              ` : `
                <div class="absolute top-4 left-4 bg-gray-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
                  支持定制
                </div>
              `}
            </div>

            <!-- Product Info -->
            <div>
              <div class="text-sm text-blue-600 font-medium mb-2">${product.category}</div>
              <h1 class="text-3xl font-bold text-gray-900 mb-4">${product.name}</h1>
              <p class="text-gray-600 leading-relaxed mb-6">${product.description}</p>

              <!-- Price -->
              <div class="mb-6 p-4 bg-gray-50 rounded-xl">
                <div class="text-sm text-gray-500 mb-1">参考价格</div>
                <div class="text-3xl font-bold text-blue-600">${product.price || '面议'}</div>
              </div>

              <!-- CTA Buttons -->
              <div class="flex flex-col sm:flex-row gap-4 mb-8">
                <button 
                  onclick="window.router && window.router.navigate('contact')"
                  class="flex-1 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
                >
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  获取报价
                </button>
                <a 
                  href="tel:400-888-6666"
                  class="flex-1 border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center"
                >
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  电话咨询
                </a>
              </div>

              <!-- Features -->
              <div class="mb-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-3">产品特点</h3>
                <div class="grid grid-cols-2 gap-3">
                  ${product.features.map(feature => `
                    <div class="flex items-center">
                      <svg class="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span class="text-sm text-gray-700">${feature}</span>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- Specs Preview -->
              <div>
                <h3 class="text-lg font-semibold text-gray-900 mb-3">技术参数</h3>
                <div class="space-y-2">
                  ${product.specs.slice(0, 3).map(spec => `
                    <div class="flex justify-between py-2 border-b border-gray-100">
                      <span class="text-gray-500">${spec.label}</span>
                      <span class="text-gray-900 font-medium">${spec.value}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>

          <!-- Full Specs Table -->
          <div class="border-t">
            <div class="p-6 lg:p-10">
              <h2 class="text-2xl font-bold text-gray-900 mb-6">详细技术参数</h2>
              <div class="overflow-x-auto">
                <table class="w-full">
                  <tbody>
                    ${product.specs.map((spec, index) => `
                      <tr class="${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}">
                        <td class="px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap">${spec.label}</td>
                        <td class="px-6 py-4 text-sm text-gray-700">${spec.value}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <!-- Related Products -->
        ${relatedProducts.length > 0 ? `
          <div class="mt-12">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">相关产品推荐</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              ${relatedProducts.map(p => `
                <div 
                  onclick="window.router && window.router.navigate('product', '${p.id}')"
                  class="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer group"
                >
                  <div class="relative overflow-hidden">
                    <img 
                      src="${p.image}" 
                      alt="${p.name}"
                      class="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div class="p-4">
                    <div class="text-sm text-blue-600 mb-1">${p.category}</div>
                    <h3 class="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      ${p.name}
                    </h3>
                    <p class="text-gray-600 text-sm line-clamp-2">${p.description}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}
