export default function NicVenturesPlatformWebsite() {
  const navItems = [
    'Trang chủ',
    'Về nền tảng',
    'Dịch vụ',
    'Hệ sinh thái đổi mới sáng tạo',
    'Tin tức - Sự kiện',
    'Đối tác',
    'Liên hệ',
  ];

  const statBubbles = [
    {
      value: '1.000+',
      label: 'Hồ sơ startup trong hệ sinh thái',
      className: 'h-52 w-52 top-0 left-8',
    },
    {
      value: '100+',
      label: 'Sự kiện kết nối mỗi năm',
      className: 'h-36 w-36 top-4 right-8',
    },
    {
      value: '8+',
      label: 'Mạng lưới đối tác quốc tế',
      className: 'h-44 w-44 bottom-2 right-20',
    },
  ];

  const platformTabs = ['Tổng quan', 'Startup', 'Nhà đầu tư', 'Deal Flow', 'Báo cáo'];

  const startups = [
    {
      name: 'GreenVolt AI',
      meta: 'Climate Tech · Seed · Hà Nội',
      description:
        'Nền tảng tối ưu năng lượng cho nhà máy bằng AI, hỗ trợ tiết giảm chi phí vận hành và phát thải.',
      score: '82/100',
      fit: 'Phù hợp cao',
    },
    {
      name: 'MediLink Labs',
      meta: 'HealthTech · Pre-Series A · TP.HCM',
      description:
        'Giải pháp điều phối chẩn đoán và chăm sóc số cho đơn vị y tế và bệnh nhân tại thị trường mới nổi.',
      score: '76/100',
      fit: 'Phù hợp khá',
    },
  ];

  const services = [
    'Chuẩn hóa và quản trị dữ liệu startup',
    'Tìm kiếm, lọc và đánh giá cơ hội đầu tư',
    'Kết nối doanh nghiệp – nhà đầu tư – tổ chức hỗ trợ',
  ];

  const insights = [
    'Báo cáo toàn cảnh startup quý I',
    'Xu hướng đầu tư theo lĩnh vực',
    'Hiệu quả kết nối trên nền tảng',
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-10">
            <div className="flex items-end gap-2">
              <div className="text-[54px] font-black leading-none tracking-tight text-[#2947E6]">NIC</div>
              <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F15A29]">
                National
                <br />
                Innovation
                <br />
                Center
              </div>
            </div>

            <nav className="hidden xl:flex xl:items-center xl:gap-8">
              {navItems.map((item, index) => (
                <a
                  key={item}
                  href="#"
                  className={`text-[15px] font-semibold ${
                    index === 0 ? 'text-[#2947E6]' : 'text-slate-900'
                  } transition-colors hover:text-[#2947E6]`}
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-xl text-slate-700">⌕</button>
            <button className="text-xl text-[#2947E6]">⇢</button>
            <div className="rounded-sm bg-[#D91E18] px-2 py-1 text-xs font-bold text-[#FFD54A]">VN</div>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-slate-100">
          <div className="absolute left-0 top-24 h-32 w-32 opacity-30">
            <div className="grid grid-cols-6 gap-3">
              {Array.from({ length: 36 }).map((_, i) => (
                <div key={i} className="h-1.5 w-1.5 rounded-full bg-[#BFCBFF]" />
              ))}
            </div>
          </div>
          <div className="absolute right-24 top-14 h-24 w-24 opacity-40">
            <div className="grid grid-cols-5 gap-3">
              {Array.from({ length: 25 }).map((_, i) => (
                <div key={i} className="h-1.5 w-1.5 rounded-full bg-[#BFCBFF]" />
              ))}
            </div>
          </div>

          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-16">
            <div className="pt-2">
              <div className="text-[18px] font-black uppercase tracking-tight text-[#2947E6] lg:text-[30px]">
                Giới thiệu nền tảng
              </div>
              <p className="mt-6 max-w-2xl text-[19px] leading-10 text-slate-800">
                NIC Ventures Platform là nền tảng dữ liệu và kết nối Doanh nghiệp – Nhà đầu tư, hỗ trợ chuẩn hóa hồ sơ startup, tìm kiếm cơ hội đầu tư, theo dõi deal flow và điều phối hệ sinh thái đổi mới sáng tạo trên một hạ tầng số thống nhất.
              </p>
              <p className="mt-4 max-w-2xl text-[19px] leading-10 text-slate-800">
                Giao diện được thiết kế theo định hướng chuyên nghiệp, đơn giản và minh bạch, phù hợp với vai trò của NIC trong việc kết nối doanh nghiệp khởi nghiệp, nhà đầu tư và các tổ chức hỗ trợ trong nước và quốc tế.
              </p>

              <button className="mt-10 rounded-full border-2 border-[#2947E6] px-10 py-4 text-[15px] font-bold uppercase tracking-[0.04em] text-[#2947E6] transition hover:bg-[#2947E6] hover:text-white">
                Xem nền tảng
              </button>
            </div>

            <div className="relative min-h-[420px]">
              {statBubbles.map((bubble, index) => (
                <div key={bubble.value} className={`absolute ${bubble.className}`}>
                  <div className="absolute inset-[-18px] rounded-full border border-slate-200" />
                  <div className="absolute inset-[-34px] rounded-full border border-slate-200" />
                  <div className="absolute inset-0 rounded-full bg-[#2F45F5] shadow-[0_25px_60px_rgba(47,69,245,0.18)]" />
                  <div className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center text-white">
                    <div className="text-5xl font-black leading-none">{bubble.value}</div>
                    <div className="mt-4 text-[13px] font-bold leading-6">{bubble.label}</div>
                  </div>
                  <div
                    className={`absolute h-5 w-5 rounded-full bg-[#F15A29] ${
                      index === 0 ? '-right-5 top-12' : index === 1 ? 'left-2 top-[-8px]' : 'left-8 top-[-10px]'
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative border-b border-slate-100 bg-white">
          <div className="mx-auto grid max-w-7xl gap-6 px-6 py-12 lg:grid-cols-[220px_1fr] lg:px-8">
            <div className="text-[18px] font-black uppercase tracking-tight text-[#2947E6] lg:text-[34px]">
              Dịch vụ
            </div>
            <div>
              <p className="text-[19px] leading-10 text-slate-800">
                Nền tảng cung cấp ba nhóm năng lực cốt lõi: chuẩn hóa dữ liệu hệ sinh thái, hỗ trợ kết nối đầu tư và cung cấp công cụ theo dõi – phân tích phục vụ điều phối, ra quyết định.
              </p>

              <div className="mt-8 grid gap-5 lg:grid-cols-3">
                {services.map((service) => (
                  <div key={service} className="rounded-[28px] border border-[#DDE5FF] bg-[#FAFCFF] px-6 py-7">
                    <div className="flex items-center gap-3">
                      <div className="h-3 w-3 rounded-full bg-[#F15A29]" />
                      <div className="text-[17px] font-bold leading-8 text-slate-900">{service}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F8FBFF] py-14">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between gap-6">
              <div>
                <div className="text-[18px] font-black uppercase tracking-tight text-[#2947E6] lg:text-[32px]">
                  Minh họa giao diện nền tảng
                </div>
                <p className="mt-3 max-w-3xl text-[18px] leading-9 text-slate-700">
                  Giao diện dashboard được thiết kế tối giản, ưu tiên khả năng tra cứu, sàng lọc, đánh giá và theo dõi cơ hội đầu tư theo đúng logic vận hành của nền tảng.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-[34px] border border-[#DDE5FF] bg-white shadow-[0_28px_80px_rgba(41,71,230,0.09)]">
              <div className="border-b border-slate-100 bg-white px-6 py-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-center gap-8">
                    <div className="text-xl font-black text-[#2947E6]">NIC Ventures Platform</div>
                    <div className="hidden lg:flex lg:items-center lg:gap-6">
                      {platformTabs.map((tab, index) => (
                        <button
                          key={tab}
                          className={`text-sm font-semibold ${
                            index === 0 ? 'text-[#2947E6]' : 'text-slate-700'
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="rounded-full border border-slate-200 bg-[#FBFDFF] px-4 py-2 text-sm text-slate-400">
                      Tìm startup, nhà đầu tư, lĩnh vực...
                    </div>
                    <div className="rounded-full bg-[#2947E6] px-4 py-2 text-sm font-semibold text-white">NIC Admin</div>
                  </div>
                </div>
              </div>

              <div className="grid gap-0 lg:grid-cols-[250px_minmax(0,1fr)]">
                <aside className="border-r border-slate-100 bg-white p-5">
                  <div className="rounded-[26px] bg-[#2F45F5] p-5 text-white">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">Vai trò hiện tại</div>
                    <div className="mt-2 text-xl font-black">Điều phối hệ sinh thái</div>
                    <p className="mt-3 text-sm leading-7 text-white/85">
                      Theo dõi dữ liệu, kết nối các bên và giám sát hiệu quả vận hành trên nền tảng.
                    </p>
                  </div>

                  <div className="mt-5 space-y-2">
                    {[
                      'Bảng điều khiển',
                      'Danh mục startup',
                      'Danh mục nhà đầu tư',
                      'Cơ hội kết nối',
                      'Sự kiện & chương trình',
                      'Báo cáo hệ sinh thái',
                    ].map((item, index) => (
                      <div
                        key={item}
                        className={`rounded-2xl px-4 py-3 text-sm font-semibold ${
                          index === 0 ? 'bg-[#EEF2FF] text-[#2947E6]' : 'text-slate-700'
                        }`}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </aside>

                <div className="bg-[#FBFDFF] p-6">
                  <div className="rounded-[28px] border border-[#E5EBFF] bg-white p-6">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                      <div>
                        <div className="inline-flex rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#2947E6]">
                          Tổng quan hệ sinh thái
                        </div>
                        <h2 className="mt-4 text-[28px] font-black leading-tight text-slate-900">
                          Bảng điều khiển dữ liệu và kết nối doanh nghiệp – nhà đầu tư
                        </h2>
                        <p className="mt-3 max-w-2xl text-[16px] leading-8 text-slate-600">
                          Tập trung dữ liệu startup, hỗ trợ tìm kiếm – lọc – đánh giá và theo dõi tiến trình kết nối trên cùng một nền tảng thống nhất.
                        </p>
                      </div>

                      <div className="grid min-w-[280px] grid-cols-2 gap-3">
                        {[
                          ['1.248+', 'Startup đã chuẩn hóa'],
                          ['186', 'Nhà đầu tư hoạt động'],
                          ['92', 'Cơ hội đang mở'],
                          ['37', 'Kết nối nổi bật'],
                        ].map(([value, label]) => (
                          <div key={label} className="rounded-3xl bg-[#F8FBFF] p-4">
                            <div className="text-3xl font-black text-[#2947E6]">{value}</div>
                            <div className="mt-2 text-sm leading-6 text-slate-600">{label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
                    <div className="space-y-4">
                      <div className="rounded-[28px] border border-[#E5EBFF] bg-white p-5">
                        <div className="flex flex-wrap gap-2">
                          {['Lĩnh vực', 'Giai đoạn', 'Địa bàn', 'Trạng thái gọi vốn', 'Điểm sẵn sàng'].map((item) => (
                            <button key={item} className="rounded-full border border-[#DDE5FF] bg-[#FBFDFF] px-4 py-2 text-sm font-semibold text-slate-700">
                              {item}
                            </button>
                          ))}
                        </div>
                      </div>

                      {startups.map((startup) => (
                        <div key={startup.name} className="rounded-[28px] border border-[#E5EBFF] bg-white p-5">
                          <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                            <div className="max-w-2xl">
                              <div className="flex flex-wrap items-center gap-2">
                                <div className="text-xl font-black text-slate-900">{startup.name}</div>
                                <div className="rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-bold text-[#2947E6]">
                                  Hồ sơ chuẩn hóa
                                </div>
                              </div>
                              <div className="mt-2 text-sm font-semibold text-slate-500">{startup.meta}</div>
                              <p className="mt-3 text-sm leading-7 text-slate-600">{startup.description}</p>
                            </div>

                            <div className="grid min-w-[230px] gap-3 rounded-[24px] bg-[#F8FBFF] p-4">
                              <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm">
                                <span className="text-slate-500">Điểm sẵn sàng</span>
                                <span className="font-bold text-[#2947E6]">{startup.score}</span>
                              </div>
                              <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm">
                                <span className="text-slate-500">Độ phù hợp</span>
                                <span className="font-bold text-[#2947E6]">{startup.fit}</span>
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-3">
                            <button className="rounded-full bg-[#2947E6] px-4 py-2.5 text-sm font-semibold text-white">
                              Xem hồ sơ
                            </button>
                            <button className="rounded-full border border-[#2947E6] px-4 py-2.5 text-sm font-semibold text-[#2947E6]">
                              Yêu cầu kết nối
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-4">
                      <div className="rounded-[28px] border border-[#E5EBFF] bg-white p-5">
                        <div className="text-lg font-black text-slate-900">Cơ hội kết nối</div>
                        <div className="mt-4 space-y-3">
                          {[
                            ['Mới', '14'],
                            ['Đang rà soát', '21'],
                            ['Đã lên lịch trao đổi', '8'],
                            ['Đang thảo luận', '5'],
                          ].map(([label, value]) => (
                            <div key={label} className="flex items-center justify-between rounded-2xl bg-[#F8FBFF] px-4 py-3">
                              <span className="text-sm font-medium text-slate-600">{label}</span>
                              <span className="text-lg font-black text-[#2947E6]">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-[28px] border border-[#E5EBFF] bg-white p-5">
                        <div className="text-lg font-black text-slate-900">Báo cáo hệ sinh thái</div>
                        <div className="mt-4 space-y-3">
                          {insights.map((item) => (
                            <div key={item} className="rounded-2xl border border-[#E5EBFF] px-4 py-3 text-sm font-semibold text-slate-700">
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
