import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import type { FriesShop } from '../types';
import { FriesImage } from '../components/FriesImage';
import { Icon } from '../components/Icon';
import { Modal } from '../components/Modal';

const EXPLORE_FILTERS = ['全部推薦', '經典細薯條', '帶皮薯條', '薯格格', '捲捲薯條', '波浪薯條'];

interface ExploreScreenProps {
  initialShopId?: string | null;
  onClearInitialShop?: () => void;
  onReviewShop: (shop: FriesShop) => void;
}

export function ExploreScreen({
  initialShopId,
  onClearInitialShop,
  onReviewShop,
}: ExploreScreenProps) {
  const { state, toggleShopSave } = useApp();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部推薦');
  const [activeShopId, setActiveShopId] = useState<string | null>(initialShopId ?? null);

  if (initialShopId && activeShopId !== initialShopId) {
    setActiveShopId(initialShopId);
  }

  const filteredShops = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.shops.filter((shop) => {
      const matchCategory =
        selectedCategory === '全部推薦' || shop.category === selectedCategory;
      const matchQuery =
        !q ||
        shop.name.toLowerCase().includes(q) ||
        shop.area.toLowerCase().includes(q) ||
        shop.category.toLowerCase().includes(q) ||
        shop.description.toLowerCase().includes(q) ||
        shop.signatureDish.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [state.shops, query, selectedCategory]);

  const activeShop = activeShopId
    ? state.shops.find((s) => s.id === activeShopId) ?? null
    : null;

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 pt-4 lg:pt-7 pb-6 flex flex-col gap-6">
      {/* Search & Filters */}
      <section className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            探索各地好薯條
          </h1>
          <span className="text-label-md text-light-on-surface-variant tabular-nums">
            共收錄 {state.shops.length} 間人氣店家
          </span>
        </div>

        <label className="block relative">
          <span className="sr-only">搜尋薯條或店家</span>
          <Icon
            name="search"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[20px] text-light-on-surface-variant pointer-events-none"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜尋薯條種類、店家名稱或地區..."
            className="w-full rounded-full bg-light-surface-container-lowest border border-light-outline-variant pl-11 pr-10 py-3 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="清除搜尋"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
            >
              <Icon name="close" className="text-[18px]" />
            </button>
          )}
        </label>

        {/* Category Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {EXPLORE_FILTERS.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 px-4 py-2 min-h-[38px] rounded-full text-label-md border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Fries Texture & Style Guide */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-lg text-light-on-surface">薯條口感小百科</h2>
          <span className="text-label-md text-light-on-surface-variant">依口感挑一款</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => setSelectedCategory('經典細薯條')}
            className="text-left bg-light-surface-container-low rounded-xl border border-light-outline-variant p-3.5 flex flex-col gap-1.5 hover:border-light-primary/40 transition-colors cursor-pointer"
          >
            <span className="px-2.5 py-0.5 self-start rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-md">
              極致酥脆
            </span>
            <h3 className="font-title text-title-md text-light-on-surface">經典細薯條</h3>
            <p className="text-body-md text-light-on-surface-variant text-pretty">
              高溫快炸鎖住香氣，適合愛卡滋口感的你。
            </p>
          </button>

          <button
            type="button"
            onClick={() => setSelectedCategory('帶皮薯條')}
            className="text-left bg-light-surface-container-low rounded-xl border border-light-outline-variant p-3.5 flex flex-col gap-1.5 hover:border-light-primary/40 transition-colors cursor-pointer"
          >
            <span className="px-2.5 py-0.5 self-start rounded-full bg-light-tertiary text-light-on-tertiary text-label-md">
              綿密紮實
            </span>
            <h3 className="font-title text-title-md text-light-on-surface">帶皮厚切薯</h3>
            <p className="text-body-md text-light-on-surface-variant text-pretty">
              保留馬鈴薯原味與鬆軟內餡，飽足感滿分。
            </p>
          </button>

          <button
            type="button"
            onClick={() => setSelectedCategory('薯格格')}
            className="hidden lg:flex text-left bg-light-surface-container-low rounded-xl border border-light-outline-variant p-3.5 flex-col gap-1.5 hover:border-light-primary/40 transition-colors cursor-pointer"
          >
            <span className="px-2.5 py-0.5 self-start rounded-full bg-light-primary text-light-on-primary text-label-md">
              香脆立體
            </span>
            <h3 className="font-title text-title-md text-light-on-surface">松露薯格格</h3>
            <p className="text-body-md text-light-on-surface-variant text-pretty">
              格子切面吸附起司粉與沾醬，每一口都夠味。
            </p>
          </button>

          <button
            type="button"
            onClick={() => setSelectedCategory('波浪薯條')}
            className="hidden lg:flex text-left bg-light-surface-container-low rounded-xl border border-light-outline-variant p-3.5 flex-col gap-1.5 hover:border-light-primary/40 transition-colors cursor-pointer"
          >
            <span className="px-2.5 py-0.5 self-start rounded-full bg-light-surface-container-high text-light-on-secondary-container text-label-md">
              沾醬神器
            </span>
            <h3 className="font-title text-title-md text-light-on-surface">波浪厚薯條</h3>
            <p className="text-body-md text-light-on-surface-variant text-pretty">
              波紋溝槽穩穩接住濃郁起司醬，超適合雙沾。
            </p>
          </button>
        </div>
      </section>

      {/* Recommended Shops List */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-lg text-light-on-surface">社群推薦店家</h2>
          <span className="text-label-md text-light-on-surface-variant">
            {selectedCategory === '全部推薦'
              ? '依熱門程度排序'
              : `篩選：${selectedCategory}（${filteredShops.length}）`}
          </span>
        </div>

        {filteredShops.length === 0 ? (
          <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-8 text-center flex flex-col items-center gap-3">
            <Icon name="search_off" className="text-[36px] text-light-on-surface-variant" />
            <p className="text-body-lg text-light-on-surface">
              找不到符合條件的薯條店家
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('全部推薦');
              }}
              className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              顯示全部店家
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredShops.map((shop) => (
              <article
                key={shop.id}
                className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant shadow-sm overflow-hidden flex flex-col gap-3 p-4 hover:border-light-primary/35 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setActiveShopId(shop.id)}
                  className="w-full h-44 overflow-hidden rounded-lg bg-light-surface-container-low cursor-pointer block text-left"
                >
                  <FriesImage
                    src={shop.imageUrl}
                    alt={shop.imageAlt}
                    fallbackLabel={shop.name}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-200"
                  />
                </button>

                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveShopId(shop.id)}
                    className="flex flex-col gap-1 text-left min-w-0 flex-1 cursor-pointer"
                  >
                    <h3 className="font-title text-title-lg text-light-on-surface truncate">
                      {shop.name}
                    </h3>
                    <div className="flex items-center flex-wrap gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-md tabular-nums">
                        {shop.rating.toFixed(1)} ★ ({shop.reviewCount})
                      </span>
                      <span className="text-label-md text-light-tertiary tabular-nums">
                        NT${shop.priceNTD} / 份
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleShopSave(shop.id)}
                    aria-label={shop.savedByMe ? `取消收藏 ${shop.name}` : `收藏 ${shop.name}`}
                    className={`w-10 h-10 rounded-full border border-light-outline-variant flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                      shop.savedByMe
                        ? 'bg-light-surface-container-low text-light-primary'
                        : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    <Icon name="bookmark" filled={shop.savedByMe} className="text-[20px]" />
                  </button>
                </div>

                <p className="text-body-md text-light-on-surface-variant text-pretty flex-1">
                  {shop.description}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant text-label-md">
                  <span className="text-light-on-surface-variant">{shop.area} · {shop.category}</span>
                  <button
                    type="button"
                    onClick={() => setActiveShopId(shop.id)}
                    className="text-light-primary hover:underline cursor-pointer"
                  >
                    查看詳情
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Shop Detail Modal */}
      <Modal
        open={Boolean(activeShop)}
        onClose={() => setActiveShopId(null)}
        title={activeShop?.name ?? '店家資訊'}
      >
        {activeShop && (
          <div className="flex flex-col gap-4">
            <div className="w-full h-52 rounded-lg overflow-hidden">
              <FriesImage
                src={activeShop.imageUrl}
                alt={activeShop.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-md tabular-nums">
                {activeShop.rating.toFixed(1)} ★（{activeShop.reviewCount} 則評論）
              </span>
              <span className="px-3 py-1 rounded-full bg-light-surface-container text-light-tertiary text-label-md tabular-nums">
                NT${activeShop.priceNTD} / 份
              </span>
              <span className="px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface text-label-md">
                {activeShop.category}
              </span>
            </div>

            <p className="text-body-md text-light-on-surface text-pretty">
              {activeShop.description}
            </p>

            <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-3.5 flex flex-col gap-2 text-body-md">
              <div className="flex items-center gap-2">
                <Icon name="restaurant" className="text-[18px] text-light-tertiary shrink-0" />
                <span className="text-light-on-surface">必點：{activeShop.signatureDish}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="location_on" className="text-[18px] text-light-tertiary shrink-0" />
                <span className="text-light-on-surface">{activeShop.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="schedule" className="text-[18px] text-light-tertiary shrink-0" />
                <span className="text-light-on-surface tabular-nums">{activeShop.hours}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="text-label-md text-light-on-surface-variant self-center mr-1">推薦沾醬：</span>
              {activeShop.sauces.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-tertiary text-label-md"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => toggleShopSave(activeShop.id)}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full border text-label-md transition-colors cursor-pointer ${
                  activeShop.savedByMe
                    ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                }`}
              >
                <Icon name="bookmark" filled={activeShop.savedByMe} className="text-[18px]" />
                {activeShop.savedByMe ? '已收藏店家' : '收藏店家'}
              </button>

              <button
                type="button"
                onClick={() => {
                  const shop = activeShop;
                  setActiveShopId(null);
                  onReviewShop(shop);
                }}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-light-primary text-light-on-primary text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <Icon name="add_a_photo" className="text-[18px]" />
                撰寫薯條評分
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
