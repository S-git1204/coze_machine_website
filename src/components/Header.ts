export function renderHeader(
  onNavigate: (page: string, param?: string) => void,
  currentPage: string
): string {
  return `
    <header class="bg-white shadow-sm sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <div class="flex items-center cursor-pointer" onclick="window.router && window.router.navigate('home')">
            <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
              <span class="text-white text-xl font-bold">HT</span>
            </div>
            <div>
              <h1 class="text-xl font-bold text-gray-900">华泰机械</h1>
              <p class="text-xs text-gray-500">专业工业设备制造商</p>
            </div>
          </div>

          <!-- Desktop Navigation -->
          <nav class="hidden md:flex space-x-8">
            <button 
              onclick="window.router && window.router.navigate('home')"
              class="px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                currentPage === 'home' 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
              }"
            >
              首页
            </button>
            <button 
              onclick="window.router && window.router.navigate('products')"
              class="px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                currentPage === 'products' || currentPage === 'product-detail'
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
              }"
            >
              产品中心
            </button>
            <button 
              onclick="window.router && window.router.navigate('about')"
              class="px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                currentPage === 'about' 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
              }"
            >
              关于我们
            </button>
            <button 
              onclick="window.router && window.router.navigate('contact')"
              class="px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                currentPage === 'contact' 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
              }"
            >
              联系我们
            </button>
          </nav>

          <!-- Mobile menu button -->
          <div class="md:hidden">
            <button 
              onclick="window.router && window.router.toggleMobileMenu()"
              class="p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile Navigation -->
        <div id="mobile-menu" class="hidden md:hidden pb-4">
          <div class="flex flex-col space-y-2 pt-4 border-t">
            <button 
              onclick="window.router && window.router.navigate('home')"
              class="px-3 py-2 text-left text-sm font-medium rounded-md ${
                currentPage === 'home' ? 'text-blue-600 bg-blue-50' : 'text-gray-700'
              }"
            >
              首页
            </button>
            <button 
              onclick="window.router && window.router.navigate('products')"
              class="px-3 py-2 text-left text-sm font-medium rounded-md ${
                currentPage === 'products' || currentPage === 'product-detail' ? 'text-blue-600 bg-blue-50' : 'text-gray-700'
              }"
            >
              产品中心
            </button>
            <button 
              onclick="window.router && window.router.navigate('about')"
              class="px-3 py-2 text-left text-sm font-medium rounded-md ${
                currentPage === 'about' ? 'text-blue-600 bg-blue-50' : 'text-gray-700'
              }"
            >
              关于我们
            </button>
            <button 
              onclick="window.router && window.router.navigate('contact')"
              class="px-3 py-2 text-left text-sm font-medium rounded-md ${
                currentPage === 'contact' ? 'text-blue-600 bg-blue-50' : 'text-gray-700'
              }"
            >
              联系我们
            </button>
          </div>
        </div>
      </div>
    </header>
  `;
}

export function renderFooter(): string {
  return `
    <footer class="bg-gray-900 text-white mt-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <!-- Company Info -->
          <div class="col-span-1 md:col-span-2">
            <div class="flex items-center mb-4">
              <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <span class="text-white text-xl font-bold">HT</span>
              </div>
              <div>
                <h3 class="text-lg font-bold">华泰机械</h3>
                <p class="text-xs text-gray-400">专业工业设备制造商</p>
              </div>
            </div>
            <p class="text-gray-400 text-sm leading-relaxed mb-4">
              华泰机械成立于2005年，专注于工业自动化设备的研发、生产和销售。产品广泛应用于汽车制造、电子电器、航空航天、金属加工等领域。
            </p>
            <div class="flex space-x-4">
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
                </svg>
              </a>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
              </a>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fill-rule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" clip-rule="evenodd"/>
                </svg>
              </a>
            </div>
          </div>

          <!-- Quick Links -->
          <div>
            <h4 class="text-sm font-semibold mb-4">快速链接</h4>
            <ul class="space-y-2">
              <li><button onclick="window.router && window.router.navigate('home')" class="text-gray-400 hover:text-white text-sm transition-colors">首页</button></li>
              <li><button onclick="window.router && window.router.navigate('products')" class="text-gray-400 hover:text-white text-sm transition-colors">产品中心</button></li>
              <li><button onclick="window.router && window.router.navigate('about')" class="text-gray-400 hover:text-white text-sm transition-colors">关于我们</button></li>
              <li><button onclick="window.router && window.router.navigate('contact')" class="text-gray-400 hover:text-white text-sm transition-colors">联系我们</button></li>
            </ul>
          </div>

          <!-- Contact Info -->
          <div>
            <h4 class="text-sm font-semibold mb-4">联系方式</h4>
            <ul class="space-y-2 text-sm text-gray-400">
              <li class="flex items-start">
                <svg class="w-4 h-4 mr-2 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                <span>江苏省苏州市工业园区星湖街328号</span>
              </li>
              <li class="flex items-center">
                <svg class="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                <span>400-888-6666</span>
              </li>
              <li class="flex items-center">
                <svg class="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                <span>sales@huatai-machine.com</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Copyright -->
        <div class="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
          <p>&copy; 2024 华泰机械有限公司. 保留所有权利. | 工业互联网解决方案专家</p>
        </div>
      </div>
    </footer>
  `;
}
