export function renderAboutPage(onNavigate: (page: string, param?: string) => void): string {
  return `
    <div class="min-h-screen bg-white">
      <!-- Hero -->
      <section class="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center">
            <h1 class="text-4xl md:text-5xl font-bold mb-4">关于华泰机械</h1>
            <p class="text-xl text-blue-100 max-w-3xl mx-auto">
              专业工业自动化设备制造商，为全球客户提供高品质的智能制造解决方案
            </p>
          </div>
        </div>
      </section>

      <!-- Company Profile -->
      <section class="py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 class="text-3xl font-bold text-gray-900 mb-6">公司介绍</h2>
              <div class="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  华泰机械有限公司成立于2005年，总部位于江苏省苏州市工业园区。公司专注于工业自动化设备的研发、生产和销售，致力于为制造业客户提供智能化、柔性化的生产解决方案。
                </p>
                <p>
                  经过近20年的发展，华泰机械已成为国内领先的工业自动化设备制造商之一，产品涵盖数控机床、激光加工设备、工业机器人、自动化装配线、智能物流系统等多个领域。
                </p>
                <p>
                  公司拥有完善的研发体系和质量管理体系，产品已通过ISO9001质量管理体系认证、CE认证等多项国际标准认证。公司产品不仅畅销国内市场，还出口到欧洲、美洲、亚洲等多个国家和地区。
                </p>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop" 
                alt="华泰机械工厂"
                class="rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Development History -->
      <section class="py-16 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">发展历程</h2>
            <p class="text-gray-600">近二十年的成长与积累</p>
          </div>

          <div class="space-y-8">
            ${[
              { year: '2005', title: '公司成立', desc: '华泰机械有限公司在苏州成立' },
              { year: '2010', title: '规模扩张', desc: '新建现代化生产基地，员工规模突破300人' },
              { year: '2015', title: '技术突破', desc: '自主研发的五轴加工中心获得国家专利' },
              { year: '2018', title: '国际化战略', desc: '产品首次出口欧洲市场，开启国际化征程' },
              { year: '2020', title: '智能升级', desc: '推出智能制造整体解决方案' },
              { year: '2024', title: '行业领先', desc: '成为国内领先的工业自动化设备制造商' }
            ].map((item, index) => `
              <div class="flex items-start">
                <div class="flex-shrink-0 w-24">
                  <div class="text-2xl font-bold text-blue-600">${item.year}</div>
                </div>
                <div class="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <div class="w-3 h-3 rounded-full bg-blue-600"></div>
                </div>
                <div class="flex-grow pb-8 ${index < 5 ? 'border-l-2 border-blue-200 ml-[-12px] pl-8' : 'ml-4'}">
                  <h3 class="text-lg font-semibold text-gray-900 mb-1">${item.title}</h3>
                  <p class="text-gray-600">${item.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Core Values -->
      <section class="py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">核心价值观</h2>
            <p class="text-gray-600">我们始终坚持</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
            ${[
              { icon: '🎯', title: '客户至上', desc: '以客户需求为导向，提供最佳解决方案' },
              { icon: '💡', title: '创新驱动', desc: '持续研发投入，保持技术领先' },
              { icon: '🤝', title: '合作共赢', desc: '与客户、合作伙伴共同成长' },
              { icon: '🛡️', title: '品质第一', desc: '严格质量控制，确保产品可靠' }
            ].map(item => `
              <div class="text-center">
                <div class="text-5xl mb-4">${item.icon}</div>
                <h3 class="text-xl font-semibold text-gray-900 mb-2">${item.title}</h3>
                <p class="text-gray-600">${item.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Team -->
      <section class="py-16 bg-gray-900 text-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold mb-4">专业团队</h2>
            <p class="text-gray-400">汇聚行业精英，为您提供专业服务</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            ${[
              { name: '张伟', role: '首席执行官', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop' },
              { name: '李明', role: '技术总监', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
              { name: '王芳', role: '销售总监', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop' },
              { name: '刘强', role: '研发经理', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop' }
            ].map(member => `
              <div class="text-center">
                <img 
                  src="${member.img}" 
                  alt="${member.name}"
                  class="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-gray-700"
                />
                <h3 class="text-lg font-semibold">${member.name}</h3>
                <p class="text-gray-400 text-sm">${member.role}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}
