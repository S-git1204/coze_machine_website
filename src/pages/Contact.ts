export function renderContactPage(onNavigate: (page: string, param?: string) => void): string {
  return `
    <div class="min-h-screen bg-gray-50">
      <!-- Hero -->
      <section class="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center">
            <h1 class="text-4xl font-bold mb-4">联系我们</h1>
            <p class="text-xl text-blue-100">
              我们的专业团队随时为您提供支持
            </p>
          </div>
        </div>
      </section>

      <!-- Contact Info -->
      <section class="py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <!-- Phone -->
            <div class="bg-white rounded-xl p-8 text-center shadow-sm">
              <div class="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
              </div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">电话咨询</h3>
              <p class="text-gray-600 mb-4">工作日 9:00-18:00</p>
              <a href="tel:400-888-6666" class="text-2xl font-bold text-blue-600 hover:text-blue-700">
                400-888-6666
              </a>
            </div>

            <!-- Email -->
            <div class="bg-white rounded-xl p-8 text-center shadow-sm">
              <div class="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">电子邮件</h3>
              <p class="text-gray-600 mb-4">24小时内回复</p>
              <a href="mailto:sales@huatai-machine.com" class="text-lg font-medium text-blue-600 hover:text-blue-700 break-all">
                sales@huatai-machine.com
              </a>
            </div>

            <!-- Address -->
            <div class="bg-white rounded-xl p-8 text-center shadow-sm">
              <div class="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              </div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">公司地址</h3>
              <p class="text-gray-600">江苏省苏州市工业园区</p>
              <p class="text-gray-600">星湖街328号</p>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="max-w-3xl mx-auto">
            <div class="bg-white rounded-2xl p-8 shadow-sm">
              <h2 class="text-2xl font-bold text-gray-900 mb-6 text-center">在线留言</h2>
              <form id="contact-form" class="space-y-6">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">您的姓名 <span class="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="请输入您的姓名"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">联系电话 <span class="text-red-500">*</span></label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="请输入您的联系电话"
                    />
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">电子邮箱</label>
                  <input 
                    type="email" 
                    name="email"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="请输入您的电子邮箱"
                  />
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">咨询产品</label>
                  <select 
                    name="product"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    <option value="">请选择产品类别</option>
                    <option value="cnc">数控机床</option>
                    <option value="laser">激光设备</option>
                    <option value="robot">工业机器人</option>
                    <option value="assembly">装配设备</option>
                    <option value="logistics">物流设备</option>
                    <option value="testing">检测设备</option>
                    <option value="other">其他</option>
                  </select>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">留言内容 <span class="text-red-500">*</span></label>
                  <textarea 
                    name="message"
                    required
                    rows="5"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    placeholder="请输入您的留言内容..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  class="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  提交留言
                </button>
              </form>

              <div id="form-success" class="hidden text-center py-8">
                <div class="text-6xl mb-4">🎉</div>
                <h3 class="text-xl font-semibold text-gray-900 mb-2">提交成功！</h3>
                <p class="text-gray-600">感谢您的留言，我们会在24小时内与您联系</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Map -->
      <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="bg-gray-200 rounded-xl overflow-hidden h-96 flex items-center justify-center">
            <div class="text-center">
              <div class="text-6xl mb-4">🗺️</div>
              <p class="text-gray-600">江苏省苏州市工业园区星湖街328号</p>
            </div>
          </div>
        </div>
      </section>
    </div>

    <script>
      document.addEventListener('DOMContentLoaded', function() {
        const form = document.getElementById('contact-form');
        const successDiv = document.getElementById('form-success');
        
        if (form) {
          form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 简单验证
            const name = form.querySelector('[name="name"]').value.trim();
            const phone = form.querySelector('[name="phone"]').value.trim();
            const message = form.querySelector('[name="message"]').value.trim();
            
            if (!name || !phone || !message) {
              alert('请填写必填项');
              return;
            }
            
            // 显示成功消息
            form.classList.add('hidden');
            successDiv.classList.remove('hidden');
          });
        }
      });
    </script>
  `;
}
