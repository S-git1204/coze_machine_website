import { categories, products } from '../data';

export function renderHomePage(onNavigate: (page: string, param?: string) => void): string {
  const featuredProducts = products.slice(0, 6);

  return `
    <div class="min-h-screen bg-white">
      <!-- Hero Section -->
      <section class="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white overflow-hidden">
        <div class="absolute inset-0 opacity-10">
          <div class="absolute inset-0" style="background-image: url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;none&quot; fill-rule=&quot;evenodd&quot;%3E%3Cg fill=&quot;%23ffffff&quot; fill-opacity=&quot;0.4&quot;%3E%3Cpath d=&quot;M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z&quot;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');"></div>
        </div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 class="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                智能制造<br/>
                <span class="text-blue-200">驱动工业未来</span>
              </h1>
              <p class="text-xl text-blue-100 mb-8 leading-relaxed">
                华泰机械专注于工业自动化设备的研发与制造，为全球客户提供高品质的数控机床、激光设备、工业机器人等智能制造解决方案。
              </p>
              <div class="flex flex-col sm:flex-row gap-4">
                <button 
                  onclick="window.router && window.router.navigate('products')"
                  class="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
                >
                  浏览产品
                </button>
                <button 
                  onclick="window.router && window.router.navigate('contact')"
                  class="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                >
                  获取报价
                </button>
              </div>
            </div>
            <div class="hidden lg:block">
              <img 
                src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&h=600&fit=crop" 
                alt="工业机器人"
                class="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
        
        <!-- Stats -->
        <div class="bg-blue-900 bg-opacity-50 backdrop-blur">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div class="text-3xl md:text-4xl font-bold mb-1">19+</div>
                <div class="text-blue-200 text-sm">年行业经验</div>
              </div>
              <div>
                <div class="text-3xl md:text-4xl font-bold mb-1">500+</div>
                <div class="text-blue-200 text-sm">企业客户</div>
              </div>
              <div>
                <div class="text-3xl md:text-4xl font-bold mb-1">50+</div>
                <div class="text-blue-200 text-sm">国家专利</div>
              </div>
              <div>
                <div class="text-3xl md:text-4xl font-bold mb-1">98%</div>
                <div class="text-blue-200 text-sm">客户满意度</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Categories Section -->
      <section class="py-16 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">产品分类</h2>
            <p class="text-gray-600 max-w-2xl mx-auto">
              我们提供完整的工业自动化产品线，满足不同行业的多样化需求
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${categories.map(cat => `
              <div 
                onclick="window.router && window.router.navigate('category', '${cat.id}')"
                class="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all cursor-pointer group border border-gray-100"
              >
                <div class="flex items-center mb-4">
                  <div class="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-2xl mr-4 group-hover:bg-blue-100 transition-colors">
                    ${cat.icon}
                  </div>
                  <h3 class="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    ${cat.name}
                  </h3>
                </div>
                <p class="text-gray-600 text-sm leading-relaxed">${cat.description}</p>
                <div class="mt-4 flex items-center text-blue-600 text-sm font-medium">
                  <span>查看产品</span>
                  <svg class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                  </svg>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Featured Products Section -->
      <section class="py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center mb-12">
            <div>
              <h2 class="text-3xl font-bold text-gray-900 mb-2">热门产品</h2>
              <p class="text-gray-600">最受欢迎的工业设备解决方案</p>
            </div>
            <button 
              onclick="window.router && window.router.navigate('products')"
              class="hidden md:flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors"
            >
              查看全部产品
              <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            ${featuredProducts.map(product => `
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
                  <div class="flex justify-between items-center">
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

          <div class="mt-8 text-center md:hidden">
            <button 
              onclick="window.router && window.router.navigate('products')"
              class="inline-flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors"
            >
              查看全部产品
              <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      <!-- Why Choose Us Section -->
      <section class="py-16 bg-gray-900 text-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold mb-4">为什么选择华泰</h2>
            <p class="text-gray-400 max-w-2xl mx-auto">
              专业品质，值得信赖
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div class="text-center">
              <div class="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 class="text-lg font-semibold mb-2">品质保证</h3>
              <p class="text-gray-400 text-sm">ISO9001质量管理体系认证，产品质量稳定可靠</p>
            </div>
            <div class="text-center">
              <div class="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 class="text-lg font-semibold mb-2">快速响应</h3>
              <p class="text-gray-400 text-sm">7×24小时技术支持，48小时内上门服务</p>
            </div>
            <div class="text-center">
              <div class="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
                </svg>
              </div>
              <h3 class="text-lg font-semibold mb-2">定制服务</h3>
              <p class="text-gray-400 text-sm">可根据客户需求提供个性化解决方案</p>
            </div>
            <div class="text-center">
              <div class="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 class="text-lg font-semibold mb-2">全球服务</h3>
              <p class="text-gray-400 text-sm">产品出口50多个国家和地区</p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="py-16 bg-blue-600">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 class="text-3xl font-bold text-white mb-4">准备好开始了吗？</h2>
          <p class="text-blue-100 mb-8 max-w-2xl mx-auto">
            联系我们，获取专业的工业自动化解决方案咨询和报价
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onclick="window.router && window.router.navigate('contact')"
              class="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
            >
              立即咨询
            </button>
            <a 
              href="tel:400-888-6666"
              class="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              400-888-6666
            </a>
          </div>
        </div>
      </section>
    </div>
  `;
}
